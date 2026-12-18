"""Check the West Hartford FY27 ledger against the two dated official PDFs.

Run python3 tools/verify_source.py town.pdf schools.pdf with Poppler's
pdftotext on PATH. No network, third-party Python dependencies or file writes.
This is an edition-specific check. Review a changed edition before reuse.
"""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess


def check(condition, message):
    if not condition:
        raise ValueError(message)


def extract(path, source):
    check(sha256(path.read_bytes()).hexdigest() == source["sha256"],
          f"Different PDF edition: {path}")
    result = subprocess.run(["pdftotext", "-layout", "-enc", "UTF-8", str(path), "-"],
                            check=True, stdout=subprocess.PIPE)
    # Make the array index match the PDF viewer's one-based page number.
    return [""] + result.stdout.decode("utf-8").split("\f")


def name(row):
    return row.get("original", row["label"])


def norm(label):
    return re.sub(r"\s+", "", label).casefold().replace("’", "'")


def dollars(token):
    return int(token.replace(",", "").replace("$", ""))


def verify_town_summary(pages, ledger):
    root = ledger["root"]
    check(ledger["adopted"] == "2026-04-20" and "April 20, 2026" in pages[3], "Budget date")
    check("GENERAL FUND EXPENDITURES AND OTHER USES" in pages[45], "Fund mismatch")
    heads = " ".join(pages[45].split())
    check("ACTUAL ADOPTED ESTIMATED ADOPTED PERCENT FY 2024-2025 FY 2025-2026 "
          "FY 2025-2026 FY 2026-2027 CHANGE" in heads, "Town p.45 columns")
    # Page 45 separates last year's adopted budget from its revised estimate.
    summary = {}
    for line in pages[45].splitlines():
        if line.strip().endswith("%"):
            label, actual, prior, estimate, adopted, percent = line.replace("$", "").rsplit(None, 5)
            summary[norm(label)] = (dollars(actual), dollars(prior), dollars(adopted))
    schools, services, capital = root["children"]
    rows = [root, schools, capital, *services["children"]]
    check(len(summary) == len(rows) == 20, "Expected town total plus 19 departments")
    for row in rows:
        check(row["page"] == 45 and summary.pop(norm(name(row)), None)
              == (row["actual"], row["prior"], row["amount"]), f"Town p.45 {name(row)}")
    for row, label in zip([root, schools, services, capital], [
            "Total Expenditures", "Board of Education", "Total Town Services", "Total Capital Financing"]):
        matches = [line for line in pages[3].splitlines() if line.strip().startswith(label)]
        nums = re.findall(r"\d[\d,]+", matches[0]) if matches else []
        check(list(map(dollars, nums[:2])) == [row["prior"], row["amount"]], f"Town p.3 {label}")
    check(services["page"] == 3 and name(services) == "Total Town Services", "Town services source")
    return schools, services, capital


def verify_town_detail(pages, row, used):
    # On expense schedules, the adopted amount is the last money column,
    # optionally followed by percent change. Never search the revenue tables.
    page = row["page"]
    pdf = pages[page]
    if page == 66:
        check("ADOPTED" in pdf and "FY 2027" in pdf, "Capital header")
        text = pdf.split("CAPITAL FINANCING", 1)[1]
    else:
        heading, text = pdf.split("SUMMARY OF EXPENDITURES", 1)
        check("Adopted Percent" in " ".join(text.split("Change", 1)[0].split())
              and "2026-27" in text.split("Change", 1)[0], f"Town p.{page} header")
        if row.get("children"):
            check(norm(name(row)) in norm(heading), f"Town p.{page} division {name(row)}")
    label = "TOTAL" if row.get("children") else name(row)
    matches = []
    lines = text.splitlines()
    for i, line in enumerate(lines):
        match = re.search(r"(?<![\d,])(\d[\d,]*)(?:\s*-?[\d.]+%)?\s*$", line)
        if not match or dollars(match[1]) != row["amount"]:
            continue
        # Wrapped account names can span as many as three printed lines.
        before = " ".join(lines[max(0, i - 2):i] + [re.split(r"[0-9$]", line)[0]])
        if norm(before).endswith(norm(label)):
            matches.append((page, i))
    check(len(matches) == 1 and matches[0] not in used,
          f"Town p.{page} {name(row)} {row['amount']:,} missing or repeated")
    used.add(matches[0])
    for child in row.get("children", []):
        check(child["page"] == page, f"Split division {name(row)}")
        verify_town_detail(pages, child, used)


def verify_schools(pages, schools):
    # Read the FY27 budget column using its physical position. In WHPS tables
    # the difference may be blank, and two accounts have only historical amounts.
    grouped = []
    accounts = {}
    for page in [5, 6, 7]:
        lines = pages[page].splitlines()
        check("GENERAL FUND" in pages[page], f"WHPS p.{page} fund")
        years = next(line for line in lines if "2023-2024" in line)
        edge = years.index("2026-2027") + len("2026-2027")
        for line in lines:
            if not re.match(r"^(?:\d{4}\s|\s+(?:Subtotal|Grand Total))", line):
                continue
            cell = [m for m in re.finditer(r"[0-9][0-9,]*", line) if abs(m.end() - edge) <= 2]
            if not cell and line[:4] in ("5511", "5580"):
                continue
            check(len(cell) == 1, f"WHPS p.{page} budget column {line}")
            amount = dollars(cell[0][0])
            if line.strip().startswith("Subtotal"):
                grouped.append((page, amount, accounts))
                accounts = {}
            elif line.strip().startswith("Grand Total"):
                check(amount == schools["amount"], "WHPS appropriation does not tie to town p.45")
            else:
                code = line[:4]
                check(code not in accounts, f"Duplicate school account {code}")
                label = re.split(r"\s{2,}", line[4:].strip())[0]
                accounts[code] = (page, label, amount)
    check(len(grouped) == len(schools["children"]) == 4 and not accounts, "School categories")
    for row, (page, amount, items) in zip(schools["children"], grouped):
        check((row["source"], row["page"], row["amount"]) == (1, page, amount),
              f"WHPS p.{page} subtotal {name(row)}")
        for item in row["children"]:
            check(items.pop(item["code"], None) == (item["page"], name(item), item["amount"]),
                  f"WHPS {item['code']} {name(item)}")
        check(not items, f"Missing WHPS codes {list(items)}")


def reconcile(row):
    children = row.get("children", [])
    check(isinstance(row["amount"], int) and row["amount"] > 0, name(row))
    if not children:
        return 1
    for key in ["amount", "actual", "prior"]:
        if key in row and all(key in item for item in children):
            check(sum(item[key] for item in children) == row[key], f"{name(row)} {key} total")
    return sum(reconcile(item) for item in children)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("town", type=Path, nargs="?", default=Path("build/town27.pdf"))
    parser.add_argument("schools", type=Path, nargs="?", default=Path("build/whps-source.pdf"))
    ledger = Path(__file__).resolve().parents[1] / "data/west-hartford-fy27.json"
    parser.add_argument("--ledger", type=Path, default=ledger)
    args = parser.parse_args()
    data = json.loads(args.ledger.read_text(encoding="utf-8"))
    town = extract(args.town, data["sources"][0])
    district = extract(args.schools, data["sources"][1])
    schools, services, capital = verify_town_summary(town, data)
    used = set()
    for department in [*services["children"], capital]:
        for item in department["children"]:
            verify_town_detail(town, item, used)
    verify_schools(district, schools)
    total = reconcile(data["root"])
    school_count = reconcile(schools)
    check(total == 598 and school_count == 68, "Unexpected number of funded accounts")
    print(f"PASS: {total} funded lines ({school_count} school accounts), "
          f"all subtotals and both PDF digests. General Fund ${data['root']['amount']:,}.")


if __name__ == "__main__":
    main()
