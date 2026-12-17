# TownDollars

**Every town budget. Your dollars, explained.**

TownDollars turns a home value and a town budget into a personal receipt. Start with West Hartford, change the home value, switch between personal and town-wide amounts, and see how a change in the budget might affect a household.

> **Concept only.** Every dollar figure, rate, share, change and date in this demo is illustrative. These are unverified examples, including the West Hartford figures. Check the town's official budget, Assessor and Board of Assessment Appeals pages before acting. This is **not a financial audit**.

West Hartford is the only active preview. Glastonbury, Farmington, Hartford and Simsbury show **Coming soon** without a rate or receipt. The next step is a reviewed FY 2026–27 General Fund receipt. See the [publication gates](PRD.md#release-2--one-real-west-hartford-budget-cycle). The [town’s financial records](https://www.westhartfordct.gov/town-departments/financial-services) are separate from the sample calculations.

## Open it locally

Download the repository from GitHub using **Code → Download ZIP**, unzip it and double-click `index.html`. JavaScript needs to be enabled. The CSS, script, examples and fonts are embedded. No install or build is needed.

For a local HTTP preview, run this from the repository root and open [localhost:8000](http://localhost:8000). Press Ctrl+C to stop.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Files

| File | Purpose |
| --- | --- |
| [INSTRUCTIONS.md](INSTRUCTIONS.md) | Working rules and reading order |
| [index.html](index.html) | Complete static site, including both color schemes and the illustrative town records |
| [README.md](README.md) | Local preview, checks and hosting |
| [PRD.md](PRD.md) | Three releases, users, evidence and acceptance tests |
| [HTML-INSTRUCTIONS.md](HTML-INSTRUCTIONS.md) | Reference order, controls, math and accessibility |
| [STRATEGY.md](STRATEGY.md) | Acquisition channels, Connecticut calendar and experiments |
| [CHATGPT-DEPLOY.md](CHATGPT-DEPLOY.md) | Reusable deployment prompt, manual clicks, DNS and HTTPS checks |
| [.gitignore](.gitignore) | OS files, temporary files and local host settings |

## Verify the receipt

Select West Hartford. At the **illustrative** 44.42 mills, multiply market value by 0.70, then divide assessed value by 1,000 and multiply by 44.42. The monthly and daily amounts use the unrounded annual tax.

| Market value | Assessed | Annual before rounding | Receipt per year | Monthly | Daily |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $500,000 | $350,000 | $15,547.00 | $15,547 | $1,296 | $42.59 |
| $620,000 | $434,000 | $19,278.28 | $19,278 | $1,607 | $52.82 |

Try **Hartford** and **West Hartford** separately. Confirm Hartford shows **Coming soon** with no receipt and returning to West Hartford restores the value and view. Check the other three town shortcuts too. Switch between **My share** and **Whole town**. The category percentages stay fixed and dollar amounts add to their respective totals. **Alert me** and both packet buttons only explain the concept.

## Hosting

Use the [GitHub repository](https://github.com/dennisxli/towndollars) with the Vercel project `towndollars` on Hobby for personal, non-commercial use. The production branch is `main`. Use the repository root, framework **Other**, no build or install command and no environment variables. Check the deployment's commit before sharing a URL. Treat the Markdown files as public too.

Vercel manages [towndollars.com](https://towndollars.com/) and its DNS. The `www` address redirects to the root. See the [deployment guide](CHATGPT-DEPLOY.md) for release checks and the manual Netlify Drop alternative. Preserve the original export privately. The public version uses a town-only placeholder.

## Guardrails

- Keep the illustrative notice, mock source labels, deadline warning and audit disclaimer visible. Never convert this page into a factual guide by changing the labels alone.
- Keep the page static. No backend, database, address lookup, accounts, signup, analytics, payment, filing or live LLM. Town matching and math run in the browser. The optional copy action omits the street address.
- Use deterministic code for calculations. Human review is required before publishing material facts. Never label spending as waste or fraud or predict an appeal outcome.
- Keep credentials and payment details out of chat, Git, issues and sample data. Use provider sign-in and checkout screens directly.

The embedded fonts are subsets of [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader), [Public Sans](https://github.com/google/fonts/tree/main/ofl/publicsans) and [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono) (renamed Receipt Mono). Copyright notices and the SIL Open Font License are in the HTML.
