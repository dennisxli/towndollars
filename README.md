<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/TownDollars-Logo-Reverse.svg">
  <img src="brand/TownDollars-Logo.svg" alt="TownDollars" width="265">
</picture></h1>

**Your tax dollars, explained.**

TownDollars turns a home value and a sample town budget into a personal receipt. [Try West Hartford](https://towndollars.com/). Enter the **market value** from a property notice. The calculator applies the 70% assessment factor for you. Explore the spending breakdown, print or copy the receipt, and follow town links to check a bill, property record or filing requirement.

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
| [brand/](brand/) | Scalable logos, town hall and receipt mark, profile image and link preview |
| [favicon.svg](favicon.svg), [favicon.ico](favicon.ico), [apple-touch-icon.png](apple-touch-icon.png) | Browser and home screen icons |
| [README.md](README.md) | Local preview, checks and hosting |
| [PRD.md](PRD.md) | Three releases, users, evidence and acceptance tests |
| [HTML-INSTRUCTIONS.md](HTML-INSTRUCTIONS.md) | Reference order, controls, math and accessibility |
| [STRATEGY.md](STRATEGY.md) | Acquisition channels, Connecticut calendar and experiments |
| [CHATGPT-DEPLOY.md](CHATGPT-DEPLOY.md) | Reusable deployment prompt, manual clicks, DNS and HTTPS checks |
| [.gitignore](.gitignore) | OS files, temporary files and local host settings |

## Verify the receipt

The page opens on West Hartford. At the **illustrative** 44.42 mills, multiply market value by 0.70, then divide assessed value by 1,000 and multiply by 44.42. The monthly and daily amounts use the unrounded annual tax.

| Market value | Assessed | Annual before rounding | Receipt per year | Monthly | Daily |
| ---: | ---: | ---: | ---: | ---: | ---: |
| $500,000 | $350,000 | $15,547.00 | $15,547 | $1,296 | $42.59 |
| $620,000 | $434,000 | $19,278.28 | $19,278 | $1,607 | $52.82 |

1. Enter `$515,000` and `150000`. The receipt should use each exact amount even when the slider cannot represent it. Enter `49000` and press Tab. The attempted value and an explanation should stay visible. Correct it before continuing.
2. Under **Change town**, try Hartford and the other three unavailable towns. Confirm each shows **Coming soon** with no receipt. Return to West Hartford and check the value and view.
3. Switch between **My share** and **Town budget**. Shares should stay fixed and dollars should sum to the selected total. Copy and print the household receipt. Verify the fiscal year and illustrative label on both.
4. Check the official links and preview the reminder and appeal checklist. Nothing is scheduled, filed or charged. Prepare a correction note without signing in or entering personal details.

See [HTML instructions](HTML-INSTRUCTIONS.md) for accessibility and display checks. The [homeowner study](PRD.md#release-1--west-hartford-concept) is a separate test with five residents.

## Hosting

Use the [GitHub repository](https://github.com/dennisxli/towndollars) with the Vercel project `towndollars` on Hobby for personal, non-commercial use. The production branch is `main`. Use the repository root, framework **Other**, no build or install command and no environment variables. Check the deployment's commit before sharing a URL. Treat the Markdown files as public too.

Vercel manages [towndollars.com](https://towndollars.com/) and its DNS. The `www` address redirects to the root. See the [deployment guide](CHATGPT-DEPLOY.md) for release checks and the manual Netlify Drop alternative. Preserve the original export privately.

## Guardrails

- Keep the illustrative notice, mock source labels, deadline warning and audit disclaimer visible. Never convert this page into a factual guide by changing the labels alone.
- Keep the page static. No backend, database, address lookup, accounts, signup, analytics, payment, filing or live LLM. Town selection and math run in the browser. Keep names, addresses and other personal data out of correction notes.
- Use deterministic code for calculations. Human review is required before publishing material facts. Never label spending as waste or fraud or predict an appeal outcome.
- Keep credentials and payment details out of chat, Git, issues and sample data. Use provider sign-in and checkout screens directly.

The embedded fonts are subsets of [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader), [Public Sans](https://github.com/google/fonts/tree/main/ofl/publicsans) and [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono) (renamed Receipt Mono). Copyright notices and the SIL Open Font License are in the HTML.
