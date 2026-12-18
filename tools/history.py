"""Build or verify isolated historical series against both pinned PDFs."""
import sys, re, json
from pathlib import Path
from verify_source import extract,verify_town_summary,verify_schools,verify_town_detail,dollars
path=Path(__file__).resolve().parents[1]/'data/west-hartford-fy27.json'
data=json.loads(path.read_text())
town,whps=[extract(Path(p),s) for p,s in zip(sys.argv[1:3],data['sources'])]
school,services,capital=verify_town_summary(town,data)
verify_schools(whps,school)
history={}
def collect(row,values):
    assert row['amount']==values[-1],(row['label'],values)
    history.setdefault(str(row['page']),{})[row.get('code',row['label'])]=values[:-1]
for n in (5,6,7):
    lines=whps[n].splitlines()
    head=next(x for x in lines if '2023-2024' in x)
    ends=[head.index(y)+9 for y in ['2023-2024','2024-2025','2025-2026','2026-2027']]
    for line in lines:
        if not re.match(r'^(?:\d{4}\s|\s+(?:Subtotal|Grand Total))',line):continue
        vals=[]
        for edge in ends:
            hits=[dollars(m[0]) for m in re.finditer(r'[0-9][0-9,]*',line) if abs(m.end()-edge)<=2]
            assert len(hits)<=1
            vals.append(hits[0] if hits else None)
        if line.strip().startswith('Grand Total'):
            assert vals==[190158676,200062772,214051800,226156566]
            history['district']=vals
        elif line.strip().startswith('Subtotal'):
            collect(school['children'][sum(len([k for k in v if not k.isdigit()]) for v in history.values())],vals)
        elif vals[-1]!=None:
            collect(next(r for g in school['children'] for r in g['children'] if r['code']==line[:4]),vals)
        else:assert line[:4] in ('5511','5580')
assert '214,051,800' in next(x for x in town[45].splitlines() if 'Education ' in x and '213,351,800' in x)
# Use matched page and line from the release verifier. Skip blanks and keep estimates distinct.
municipal=[]
def read_detail(row):
    used=set()
    verify_town_detail(town,row,used)
    page=row['page']
    if page==66:
        body=town[page].split("CAPITAL FINANCING",1)[1]
    else:
        body=town[page].split("SUMMARY OF EXPENDITURES",1)[1]
    line=body.splitlines()[min(used)[1]]
    if row.get('children'):
        line=next(body.splitlines()[i] for _,i in used if 'TOTAL' in body.splitlines()[i] and f"{row['amount']:,}" in body.splitlines()[i])
    matches=list(re.finditer(r'(?<![\w,])(?:\(?\$?[\d,]+\)?|-)(?![\w,.%])',re.sub(r'[-.\d]+%\s*$','',line)))
    nums=[m[0] for m in matches]
    if page!=66 and len(nums)!=5:
        years=next(l for l in body.splitlines() if '2026-27' in l)
        edges=[m.end() for m in re.finditer('2024-25|2025-26|6 Months|2026-27',years)]
        assert len(edges)==5,(page,years)
        nums=['-']*5
        nums[4]=matches[-1][0]
        for m in matches[:-1]:
            j=min(range(5),key=lambda i:abs(m.end()-edges[i]))
            if j>1:continue
            assert abs(m.end()-edges[j])<=max(3,min(abs(edges[j]-e) for e in edges if e!=edges[j])*0.4) and nums[j]=='-',(page,edges,line,m)
            nums[j]=m[0]
    cells=[None if x=='-' else (-1 if '(' in x else 1)*dollars(x.strip('()')) for x in nums]
    assert cells[-1]==row['amount'],line
    municipal.append([page,row['label'],row['amount'],None if page==66 else cells[0],cells[0 if page==66 else 1]])
    for child in row.get('children',[]):read_detail(child)
for dept in [*services['children'],capital]:
    for row in dept['children']:read_detail(row)
history['town']=municipal
assert len(municipal)==580
if '--write' in sys.argv:
    data['history']=history
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
else:assert data['history']==history
print('Verified WHPS years, including',sum(v.count(None) for k in ['5','6','7'] for v in history[k].values()),'unreported historical cells')
