<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/TownDollars-Logo-Reverse.svg">
  <img src="brand/TownDollars-Logo.svg" alt="TownDollars" width="265">
</picture></h1>

**Your tax dollars, explained.**

Find a residential parcel, read the relevant page of the [West Hartford revaluation report](https://www.westhartfordct.gov/town-departments/assessment/revaluation), compare assessments and work through a free appeal checklist. [Find a property](https://towndollars.com/) · [Prepare for an appeal](https://towndollars.com/#deadlines) · [Compare packages](https://towndollars.com/#services) · [About](https://towndollars.com/#about)

Select a residential address or search with a parcel ID, for example `PID 2`. A static copy of the [November 10, 2026 town report](https://resources.finalsite.net/images/v1794328178/westhartfordctgov/yg9aiv1djoxkkg826f1t/2026revaluationvalues.pdf) fills in both market values and links to the parcel's page. Confirm the ID, especially for multi-unit addresses. Each receipt covers one parcel. The site calculates both assessments at 70% and estimates the current annual tax from the prior value only, using the [adopted FY 2026–27 rate](https://resources.finalsite.net/images/v1783610653/westhartfordctgov/lahwkjkujprrnqq3wnf0/AdoptedBudgetFY27.pdf#page=470). This is **not a financial audit**.

A later notice may differ. **Edit values** lets you change the market values and rate in this tab. **Restore town values** returns to the November snapshot and adopted rate. A local edit does not correct an official record. No future tax bill, appeal eligibility or outcome is predicted.

The public site contains no owner names, private valuation evidence, payment entry, reservations or accounts. The [General Fund explorer](https://towndollars.com/#budget) uses the town’s adopted plan. **My share is illustrative** and follows the prior-value estimate or an explicitly labeled sample. Independent finance review of household allocations remains open. Other towns remain marked **Coming soon**.

## Open it locally

Download the repository from GitHub using **Code → Download ZIP**, unzip it and double-click `index.html`. JavaScript needs to be enabled. The CSS, script, examples and fonts are embedded. No install or build is needed for the calculator or budget. Local previews offer personal copies only.

For a local HTTP preview, run this from the repository root and open [localhost:8000](http://localhost:8000). Press Ctrl+C to stop.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Appeal support and availability

**Check my assessment** starts the lookup. **Compare bills** compares two annual totals locally, including the monthly difference. **Free appeal guide** and **Check my next steps** lead to the filing resources and package comparison. The practice questionnaire stays in the current tab. Residents should check filing dates and forms with the Board even when appointments are unavailable.

1. Select **Check availability** on a package to read its scope and limits.
2. Choose **View availability without saving** or check the optional acknowledgment. A confirmed save opens availability and provides a downloadable receipt. If confirmation fails, **Retry and continue** reuses the reference. Residents can also continue without retrying.
3. Choose **Notify me when available** after entering a full name, email, required US phone and separate consent to one appointment email. Saving a disclosure is independent. Joining costs nothing and does not reserve a spot. No checkout, phone outreach or automatic emails.

The evaluation is $49.99, the simple appeal proposal is $99.99 and the in-depth review is $299. Appointments are unavailable through December 31, 2026. Later dates are unconfirmed.

### Disclosure receipts and privacy

On the production domain the optional checkbox creates a private receipt with the exact disclosure, version, package and price, action, random reference, server time and SHA-256 checksum. The browser sends only a package key, terms version, random reference and affirmative action. Names, properties, answers and device identifiers stay out of the record. Normal hosting traffic metadata is separate.

`POST /api/acknowledgment` uses separate private storage. There is no public read endpoint. The service uses a 730-day retention setting with expiry at the following UTC midnight. Review retention with counsel before taking orders. A checksum helps detect changes. Identity remains unverified. Download the copy before leaving the tab.

The production endpoint in `api/openings.mjs` accepts only the contact fields, package, permission and version. The private Supabase table assigns a case ID and time. Repeated email and package pairs retain the first request and expiration. The hourly job in `api/expire-openings.mjs` purges expired rows. Exclude tests. Use only unexpired cases for manual notification. Reconcile the CRM using case IDs only. Keep names, emails, phone numbers, searches and anonymous receipts out of the sync.

Authorized operators can locate the JSON file by receipt reference in **Vercel → Storage → private Blob store → Browser → acknowledgments**. Compare the stored JSON against a visitor copy locally with `node tools/verify-acknowledgment.mjs private.json visitor.txt`. The second argument is optional. The comparator checks the embedded JSON. Keep both files out of Git. Reserve `checks/` for synthetic tests.

Edit the source components in `tools/packages/` and run `node tools/packages/build.cjs` to refresh their inline copies in `index.html`. Vercel installs the pinned Blob SDK and bundles the function. Keep the embedded disclosure and server contract synchronized and increment the version whenever the words or price change.

## Files

| File | Purpose |
| --- | --- |
| [INSTRUCTIONS.md](INSTRUCTIONS.md) | Working rules and reading order |
| [index.html](index.html) | Self-contained receipt with parcel values, source links, editable calculator, appeals, packages and About |
| [brand/](brand/) | Scalable logos, town hall and receipt mark, profile image and link preview |
| [favicon.svg](favicon.svg), [favicon.ico](favicon.ico), [apple-touch-icon.png](apple-touch-icon.png) | Browser and home screen icons |
| [tools/parcel_index.py](tools/parcel_index.py) | Build the local search index from the dated town report |
| [api/acknowledgment.mjs](api/acknowledgment.mjs), [lib/](lib/) | One private receipt function and versioned terms |
| [supabase/](supabase/) | Private operations schema, service terms, prices and read-only verification. Excluded from the Vercel deployment. |
| [tools/acknowledgment.test.mjs](tools/acknowledgment.test.mjs) | Offline tests for validation, private storage and retries |
| [tools/budget-build.cjs](tools/budget-build.cjs) | Validate and sync the public source ledger |
| [tools/verify_source.py](tools/verify_source.py) | Compare source documents with the ledger |
| [tools/budget-test.js](tools/budget-test.js) | Browser checks of budget and disclosures |
| [tools/receipt-test.js](tools/receipt-test.js) | Browser checks of source pages, edits, resets, ambiguity and privacy |
| [tools/check.cjs](tools/check.cjs) | Check index integrity, tax arithmetic, household allocation and package separation |
| [tools/packages/](tools/packages/) | Source for the public package comparison and local sync script |
| [README.md](README.md) | Local preview, checks and hosting |
| [PRD.md](PRD.md) | Three releases, users, evidence and acceptance tests |
| [HTML-INSTRUCTIONS.md](HTML-INSTRUCTIONS.md) | Reference order, controls, math and accessibility |
| [STRATEGY.md](STRATEGY.md) | Acquisition channels, Connecticut calendar and experiments |
| [CHATGPT-DEPLOY.md](CHATGPT-DEPLOY.md) | Reusable deployment prompt, manual clicks, DNS and HTTPS checks |
| [.gitignore](.gitignore) | OS files, temporary files and local host settings |

## Verify the receipt

Run `npm test` with Node 24 or newer. The additional browser regression scenario is in `tools/receipt-test.js`. Use it only in a disposable local browser tab with the page loaded. Reload the tab afterwards. For manual testing, open **Enter values manually**. Use the [real estate mill rate from the Tax Office](https://www.westhartfordct.gov/town-departments/tax-office/faqs) for the 2025 Grand List. Enter 46.77 in the rate field for these two test cases. Apply only to the prior market value for FY 2026–27. The next valuation is never used to forecast the future bill.

| Test market value | Calculated assessment | Expected annual estimate |
| ---: | ---: | ---: |
| $500,000 | $350,000 | $16,369.50 |
| $620,000 | $434,000 | $20,298.18 |

1. Try a partial address, then a full address with an abbreviated street suffix, a condo unit and a parcel ID. Check keyboard selection and confirm an ambiguous street never automatically selects a parcel.
2. Check the town source page. Switch properties and verify no stale comparisons, print content or selections remain. Verify the resident's address never appears in the URL or copied text.
3. Try custom values, a malformed number and the slider. Change only the proposed value. The current annual estimate must stay unchanged. Copy and print the calculation, then try each unavailable town and return.
4. Open the budget and switch between **My share** and **Whole town**. Search schools for 5112 and check the linked schedule. The totals must reconcile. Check the reminder preview, appeal checklist, About and the local correction note.

## Reproduce the FY 2026–27 budget

The dated [ledger](data/west-hartford-fy27.json) records both source editions, retrieval times, SHA-256 fingerprints and the complete General Fund hierarchy. The [town report](https://resources.finalsite.net/images/v1783610653/westhartfordctgov/lahwkjkujprrnqq3wnf0/AdoptedBudgetFY27.pdf#page=3) provides the adopted summary on PDF page 3 and the 19 department lines and prior-year columns on page 45. [West Hartford Public Schools](https://www.whps.org/boe/budget-information) supplies 68 funded accounts on General Fund pages C-4 through C-6. Exclude combined funds. Source links use one-based viewer page numbers.

Run `python3 tools/verify_source.py town.pdf schools.pdf` with Poppler and those exact PDFs to compare the 598 funded lines, labels, codes, source pages and totals. The $387,312,715 total includes $226,156,566 for schools. The town's original FY 2025–26 education budget is $700,000 below the district comparison base due to carryforward, explained on town p. 33. The FY 2024–25 actual education figures differ by $6,800 on town p. 45 and WHPS C-6. The comparison follows the town throughout. The reason for that historical difference remains unresolved.

Run `node tools/budget-build.cjs` after an approved ledger update, then `node tools/check.cjs` to compare the embedded data with the ledger and verify every allocation. Use `tools/budget-test.js` in a disposable local tab to test navigation, resets, disclosure and export. The CSV has one row per hierarchy entry. Add only Detail rows. No household amounts are exported. Keep the source PDFs outside the repository. When updating, review the source edition, run both checks and document every revision in the public source history.

## Refresh the parcel directory

Use the [town file](https://www.westhartfordct.gov/fs/resource-manager/view/11dc3381-39a3-4a34-b74f-439e185fb47c) dated November 10, 2026. Keep the PDF outside the website. Run `python3 tools/parcel_index.py /path/to/report.pdf /tmp/directory.json --values` with Poppler installed. The directory in the `parcels` script in index.html is this JSON verbatim. Confirm the document hash, exact records, source pages, ambiguous addresses and review status before replacing it.

Two parsers independently checked all 22,450 source rows. Excluding commercial records, repeated parcel IDs and unnumbered lots yields 21,435 numbered residential parcels and 21,071 distinct property addresses. 131 addresses have multiple IDs. Never infer omitted units, attach owner data, scrape a listing service, or swap in a newer report without review. The verification script pins the complete embedded index to its reviewed SHA-256 digest.

## Hosting

Use the existing GitHub repository and its linked Vercel Pro deployment. The production branch is `main`. Use the repository root, framework **Other**, automatic dependency installation, the repository build settings and the connected private Blob store. Never put its credential in the client. Check the deployment's commit before sharing a URL. Treat the Markdown files as public too.

Vercel manages [towndollars.com](https://towndollars.com/) and its DNS. The `www` address redirects to the root. See the [deployment guide](CHATGPT-DEPLOY.md) for release checks and the manual Netlify Drop alternative. Preserve the original export privately.

## Guardrails

- Keep the free guide accessible without selecting a package. Live services require a separate review of business scope, bookings, refunds and payments.
- Run searches and calculations in the tab. Never retain a query, send it to third parties or sell resident data. Keep names, addresses and private evidence out of corrections.
- Link to the official Board for current requirements. Never decide eligibility, judge an appeal or promise a tax reduction. Preserve the audit disclaimer and the illustrative warning on any sample data.
- Keep credentials and payment details out of chat, source control and issue reports.

The embedded fonts are subsets of [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader), [Public Sans](https://github.com/google/fonts/tree/main/ofl/publicsans) and [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono) (renamed Receipt Mono). Copyright notices and the SIL Open Font License are in the HTML.

## Board reminder operations
The free guide and calendar file work locally. Production uses /api/board and the existing private intake configuration with migration 202612180004. The Board list is separate from appointment leads. No mail is sent automatically. Before manual fulfillment, recheck the official Board page, confirm owner authorization and use only unexpired, still opted-in requests. Remove fulfilled records to avoid a repeat send. Cancellation removes a pending request. New requests stop at the start of February 22, 2027 Eastern. Remaining records expire at the end of that day or 90 days after signup, whichever is earlier, with the hourly cleanup job. Review the date and downloads for each cycle.

## Resident feedback
Production /api/feedback accepts same-origin JSON with explicit feedback consent only. The 202612180005 migration adds a private queue and restricted RPC using the existing server intake configuration. The daily TownDollars sync at 9 AM Eastern copies pending feedback to the owner's separate private Notion feedback database. It verifies each unique receipt before clearing staged name, email and message. Synced receipt metadata is purged after 90 days on a subsequent intake or build. Never enroll a feedback contact in a marketing or appointment list. Handle removals in the private table and check pending receipts before deleting a contact. Use tools/feedback-uat.py for isolated browser checks.
