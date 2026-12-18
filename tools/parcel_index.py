"""Build the offline search index from West Hartford's November 10, 2026 report.
Run: python3 tools/parcel_index.py <town-pdf> <output-path> [--values]
Requires pdftotext (Poppler). The default export is a directory only.
Keep unpublished data outside the web root and review changes before release.
"""
from collections import Counter
from hashlib import sha256
from pathlib import Path
import argparse
import json
import re
import subprocess

DIGEST = '584a275526ca8280ff5b2ba04b97a09c2ac18a7662e0540c3c543bd90266bad3'
LINE = re.compile(r'^\s*(\d+)\s+(.+?)\s{2,}([A-Z0-9# _-]+?)\s+(Residential|Commercial)\s+\$([0-9,]+)\s+\$([0-9,]+)\s*$')
def extract(path):
    if sha256(path.read_bytes()).hexdigest() != DIGEST:
        raise ValueError('Unexpected edition. Review the file, parsing rules, release and counts together.')
    pages = subprocess.check_output(['pdftotext','-layout',str(path),'-']).decode().rstrip().split('\f')
    if len(pages)!=489:
        raise ValueError('Incomplete document')
    for page,body in enumerate(pages,1):
        n = 0
        for line in body.splitlines():
            if '$' not in line:
                continue
            m = LINE.fullmatch(line)
            if not m:
                raise ValueError(f'Unexpected layout on page {page}')
            pid, account, addr, kind, old, new = m.groups()
            if not re.fullmatch(r'\d{4} \S+ \S+( \S+)?', account):
                raise ValueError(f'Account layout on page {page}: {pid}')
            n += 1
            yield [int(pid),' '.join(addr.split()),int(old.replace(',','')),int(new.replace(',','')),page,kind]
        if n!=(46 if page<489 else 2):
            raise ValueError(f'Incomplete page {page}')
def parcels(source):
    seen = {}
    for pid, addr, old, new, page, kind in extract(source):
        if kind!='Residential' or not re.match(r'^\d',addr):
            continue
        row = [pid,addr,page,old,new]
        prev = seen.setdefault(pid,row)
        if prev[1]!=addr or prev[3:]!=row[3:]:
            raise ValueError(f'Conflicting records for PID {pid}')
    counts = Counter(r[1] for r in seen.values())
    if (len(seen),len(counts),sum(v>1 for v in counts.values()))!=(21435,21071,131):
        raise ValueError('Unexpected residential coverage')
    return list(seen.values())
def encode(rows, include_values=False):
    # Group by street to avoid repeating its name thousands of times.
    streets = {}
    for pid,addr,page,old,new in rows:
        num,street = addr.split(' ',1)
        street,_,unit = street.partition(' #')
        entry = [num+('#'+unit if unit else ''),pid,page]
        if include_values:
            entry.extend([old,new])
        streets.setdefault(street,[]).append(entry)
    return json.dumps(streets,separators=(',',':'),ensure_ascii=True)
if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('source',type=Path)
    cli.add_argument('output',type=Path)
    cli.add_argument('--values',action='store_true',help='Use only for private review or approved publication')
    args=cli.parse_args()
    args.output.write_text(encode(parcels(args.source),args.values),encoding='utf-8')
