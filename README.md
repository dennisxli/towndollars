<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/TownDollars-Logo-Reverse.svg">
  <img src="brand/TownDollars-Logo.svg" alt="TownDollars" width="265">
</picture></h1>

**Your tax dollars, explained.**

Find a residential parcel, read the relevant page of the [West Hartford revaluation report](https://www.westhartfordct.gov/town-departments/assessment/revaluation), compare assessments and work through a free appeal checklist. [Find a property](https://towndollars.com/) · [Prepare for an appeal](https://towndollars.com/#deadlines) · [About](https://towndollars.com/#about)

The public directory matches numbered residential addresses to parcel IDs and report pages. Enter the prior and proposed market values and current bill's real estate rate to calculate an estimate. The November 10 report may differ from a later notice. Use the latest record. No estimate is a balance due, appraisal or legal determination. This is **not a financial audit**.

The public site contains no owner names, private valuation evidence, payment entry, reservations or accounts. The separate sample spending explanation is **illustrative**. It uses a fictitious budget and an example home independently of the parcel search. Publication of household allocations depends on [review gates](PRD.md#release-2--one-real-west-hartford-budget-cycle). Other towns remain marked **Coming soon**.

## Open it locally

Download the repository from GitHub using **Code → Download ZIP**, unzip it and double-click `index.html`. JavaScript needs to be enabled. The CSS, script, examples and fonts are embedded. No install or build is needed.

For a local HTTP preview, run this from the repository root and open [localhost:8000](http://localhost:8000). Press Ctrl+C to stop.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

### Compare packages locally

Run `node tools/packages/build.cjs` from the project root and open `tools/packages/Packages-Preview.html`. Choose **Packages** to compare the proposed $49.99 evaluation, $99.99 simple appeal proposal and $299 in-depth review with a 30-minute consultation. Each includes a list of records to gather. The generated page uses the public directory and has no booking or payment flow. Vercel excludes `tools/` from the free release. Keep automatic valuations and booking rehearsals separate.

## Files

| File | Purpose |
| --- | --- |
| [INSTRUCTIONS.md](INSTRUCTIONS.md) | Working rules and reading order |
| [index.html](index.html) | Static site with an inline parcel directory, local calculator, About view and free appeal guide |
| [brand/](brand/) | Scalable logos, town hall and receipt mark, profile image and link preview |
| [favicon.svg](favicon.svg), [favicon.ico](favicon.ico), [apple-touch-icon.png](apple-touch-icon.png) | Browser and home screen icons |
| [tools/parcel_index.py](tools/parcel_index.py) | Build the local search index from the dated town report |
| [tools/check.cjs](tools/check.cjs) | Check index integrity, tax arithmetic, sample allocation and package separation |
| [tools/packages/](tools/packages/) | Local package comparison generator, HTML and styles |
| [README.md](README.md) | Local preview, checks and hosting |
| [PRD.md](PRD.md) | Three releases, users, evidence and acceptance tests |
| [HTML-INSTRUCTIONS.md](HTML-INSTRUCTIONS.md) | Reference order, controls, math and accessibility |
| [STRATEGY.md](STRATEGY.md) | Acquisition channels, Connecticut calendar and experiments |
| [CHATGPT-DEPLOY.md](CHATGPT-DEPLOY.md) | Reusable deployment prompt, manual clicks, DNS and HTTPS checks |
| [.gitignore](.gitignore) | OS files, temporary files and local host settings |

## Verify the receipt

Run `node tools/check.cjs`. For manual testing, open **Enter values manually**. Use the [real estate mill rate from the Tax Office](https://www.westhartfordct.gov/town-departments/tax-office/faqs) for the 2025 Grand List. Enter 46.77 in the rate field for these two test cases. Apply only to the prior market value for FY 2026–27. The next valuation is never used to forecast the future bill.

| Test market value | Calculated assessment | Expected annual estimate |
| ---: | ---: | ---: |
| $500,000 | $350,000 | $16,369.50 |
| $620,000 | $434,000 | $20,298.18 |

1. Try a partial address, then a full address with an abbreviated street suffix, a condo unit and a parcel ID. Check keyboard selection and confirm an ambiguous street never automatically selects a parcel.
2. Check the town source page. Switch properties and verify no stale comparisons, print content or selections remain. Verify the resident's address never appears in the URL or copied text.
3. Try custom values, a malformed number and the slider. Change only the proposed value. The current annual estimate must stay unchanged. Copy and print the calculation, then try each unavailable town and return.
4. Open the separately labeled spending example and switch between **My share** and **Town budget**. The totals must reconcile. Check the reminder preview, appeal checklist, About and the local correction note.

## Refresh the parcel directory

Use the [town file](https://www.westhartfordct.gov/fs/resource-manager/view/11dc3381-39a3-4a34-b74f-439e185fb47c) dated November 10, 2026. Keep the PDF outside the website. Run `python3 tools/parcel_index.py /path/to/report.pdf /tmp/directory.json` with Poppler installed. The directory in the `parcels` script in index.html is this JSON verbatim. Confirm the document hash, exact records, source pages, ambiguous addresses and review status before replacing it.

Two parsers independently checked all 22,450 source rows. Excluding commercial records, repeated parcel IDs and unnumbered lots yields 21,435 numbered residential parcels and 21,071 distinct property addresses. 131 addresses have multiple IDs. Never infer omitted units, attach owner data, scrape a listing service, or publish the review-only values export without approval.

## Hosting

Use the [GitHub repository](https://github.com/dennisxli/towndollars) with the Vercel project `towndollars` on Hobby for personal, non-commercial use. The production branch is `main`. Use the repository root, framework **Other**, no build or install command and no environment variables. Check the deployment's commit before sharing a URL. Treat the Markdown files as public too.

Vercel manages [towndollars.com](https://towndollars.com/) and its DNS. The `www` address redirects to the root. See the [deployment guide](CHATGPT-DEPLOY.md) for release checks and the manual Netlify Drop alternative. Preserve the original export privately.

## Guardrails

- Keep the free information service separate from paid services. A commercial launch requires suitable hosting, business and service review and an explicit decision about bookings, refunds and payments.
- Run searches and calculations in the tab. Never retain a query, send it to third parties or sell resident data. Keep names, addresses and private evidence out of corrections.
- Link to the official Board for current requirements. Never decide eligibility, judge an appeal or promise a tax reduction. Preserve the audit disclaimer and the illustrative warning on any sample data.
- Keep credentials and payment details out of chat, source control and issue reports.

The embedded fonts are subsets of [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader), [Public Sans](https://github.com/google/fonts/tree/main/ofl/publicsans) and [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono) (renamed Receipt Mono). Copyright notices and the SIL Open Font License are in the HTML.
