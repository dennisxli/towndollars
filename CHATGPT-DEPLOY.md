# Deploy TownDollars

Use GitHub for version history and Vercel Pro for the public site. The project name is `towndollars`, the source is [dennisxli/towndollars](https://github.com/dennisxli/towndollars), and the production branch is `main`. Use the existing project if it is already linked. Importing a second copy can leave two URLs serving different versions.

Deploy the reviewed `index.html`. It includes the dated residential parcel data, FY 2026–27 tax rate, free guide and informational package comparison. Keep raw exports, rehearsal screens, credentials and resident data out of the repository. Keep `/tools/` in `.vercelignore`. Personal acknowledgment receipts on the production domain require the private Vercel Blob store. The calculator, budget and free guide work without it.

## Publication checks

Run `npm test` to verify the approved index digest, tax math, disclosure, calls to action and matching package components. If you edit the package templates, run `node tools/packages/build.cjs` before the checks. A revision to the town's PDF or mill rate requires a new review. Verify by parcel ID and source page. Test an amendment and restore it, confirm the original annual tax when changing only the proposed value, and check the printout. Check the package-specific disclosure on a narrow screen. On preview URLs acknowledgments stay in the tab. Production sends one narrow POST on checking. Never use a real resident acknowledgment for a deployment test. Test the private write, read and expiry using a synthetic record under checks/ and verify read requests to the production endpoint are rejected. Packages are informational. Keep customer contact, reservations, payments and filings out of this release.

## Reusable ChatGPT deployment prompt

The original December 17 handoff follows. Its static-only instructions predate the narrow Release 1.6 acknowledgment exception and the sourced General Fund. Its Porkbun instructions are historical. The domain is already registered and managed through Vercel. Use section C for the current setup. For future edits, follow the current [HTML instructions](HTML-INSTRUCTIONS.md) and committed `index.html` wherever the original prompt differs. Keep the root files, the `brand/` folder and the Vercel link. Follow INSTRUCTIONS.md and PRD.md first. Only West Hartford has a receipt in the current preview. Keep the other four towns marked “Coming soon” and withhold unverified dates.

```text
You are my deployment engineer for a hobby static website called TownDollars.

I have attached `towndollars-mockup.html`, a self-contained concept mockup. Treat it as the reference implementation. Preserve its content order, interactions, wording, and visual design unless a change is required for valid HTML, accessibility, mobile layout, or deployment.

Your job, in order:

1. Inspect the file and report: page title, external dependencies, JavaScript interactions, accessibility problems, broken links, and anything that would block static hosting. Do not redesign it.
2. Keep the visible notice that the figures are illustrative mockup examples, not verified live West Hartford data. Do not remove the “not a financial audit” disclaimer.
3. Prepare a deployable project. Prefer this structure: `index.html`, `README.md`, and, only if needed, separate `styles.css` and `app.js`. If you split the file, prove the split version behaves the same: town selector, home-value slider calculations, My Share / Whole Town toggle, and Alert me concept notice.
4. Calculation check: assessed value = home value × 0.70; annual tax = assessed value ÷ 1,000 × mill rate. Test at least two home values and show me the expected and actual results.
5. Run a local preview or the closest available check. Report console errors, mobile overflow, keyboard access, and contrast issues you found and fixed.
6. Give me deployment steps for both options, with exact clicks, before changing any account: Option A, Netlify Drop for a fast preview; Option B, GitHub repository connected to Netlify or Vercel for ongoing edits. Recommend one for a hobby project and say why.
7. When I confirm the host, prepare everything up to the point where I must sign in, connect an account, buy a domain, or change DNS. Stop at each of those points and tell me exactly what to click. Never ask me to paste a password, API key, or payment detail into chat.
8. After the preview URL works, give me the custom-domain steps for `towndollars.com` at Porkbun and the DNS records the host provides. Do not invent DNS records; copy them from the host's domain screen. Include how to verify HTTPS is active.
9. Finish with a short launch checklist: preview tested on phone and desktop, illustrative-data notice visible, disclaimer visible, HTTPS working, domain resolving, and a list of files changed.

Ask me only when a choice changes cost, account access, or whether illustrative figures become public. Otherwise make the conservative choice and continue.
```

## Manual route

The owner handles sign-in, account permissions, purchases and DNS edits directly on the provider's screens. Stop at any of those prompts. Never send passwords, tokens, API keys or payment details in chat.

### A. One-off Netlify Drop preview

1. Unzip the GitHub download. Put `index.html`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` and the `brand/` folder together in an otherwise empty folder. Keep the artwork inside `brand/`.
2. Open [Netlify Drop](https://app.netlify.com/drop). If asked, sign in on Netlify. Drag the folder into the drop area. This can publish a public URL immediately.
3. Open the generated preview URL. Recheck the notices and controls. Future GitHub pushes do not update a manual upload.

### B. GitHub and Vercel for ongoing edits

1. In the [Vercel dashboard](https://vercel.com/dashboard), select the Pro team hosting TownDollars. If asked, choose **Log In → Continue with GitHub** and complete the provider's sign-in.
2. If `towndollars` exists, open **Settings → Git** and check **Connected Git Repository**. It should read `dennisxli/towndollars`. If it matches, skip the import. If it is unlinked, choose **Connect Git Repository → GitHub**, find the exact repository and choose **Connect**. Do not disconnect a different repository without checking.
3. Only for a new project, use **Add New → Project → Import Git Repository**. Choose the GitHub account `dennisxli`, find `towndollars`, and click **Import**. If access is missing, the owner selects **Configure GitHub App → Only select repositories**, adds `dennisxli/towndollars` while preserving existing selections, then clicks **Save** or **Install**. Return to Vercel.
4. Set **Project Name** to `towndollars`, **Framework Preset** to **Other** and **Root Directory** to the repository root. Leave **Build Command** and **Install Command** on automatic settings with default output at the root. Keep the private store connected and credentials server-side. Never promote a temporary probe build. **Deploy** can publish the production branch. Use it when ready to publish the reviewed site.
5. Open **Deployments**. Match the branch and commit to GitHub. Wait for **Ready**, open the deployment, and check whether the target is Preview or Production. A protected preview may ask the owner to sign in. Keep protection in place. Pushes to the production branch deploy to production, and other branches can be tested in preview.
6. For a reviewed preview that should go live, use **Deployments → selected deployment → … → Promote to Production** and review the target before confirming. Skip this if the intended commit is already in production. Recheck the production URL. For a bad release, revert the change in Git and verify the replacement deployment.

### C. Verify the existing Vercel domain

Vercel manages registration and DNS for [towndollars.com](https://towndollars.com/). The production project serves that address. [www.towndollars.com](https://www.towndollars.com/) redirects permanently to the root using HTTP 308. Routine releases require no domain purchase or DNS edits.

1. Open **Vercel → towndollars → Settings → Domains**. Check both domain names on the existing production project. If either is missing, first confirm the team and project.
2. Open both addresses in a private browser window. Confirm HTTPS, no sign-in or certificate warning, the redirect from `www` to the root, and the correct receipt page. Compare the live version with the intended commit on `main`.
3. If a domain reports a configuration problem, inspect that domain's Vercel instructions. Only the owner should change DNS. Use the exact records shown for this project and preserve mail and unrelated records.

## Launch checklist

- [ ] Latest intended Git commit matches the deployment and the environment is correct.
- [ ] Phone and desktop load without overflow, console errors or hidden keyboard focus. Check section links and text at 200% enlargement.
- [ ] Both [calculation examples](README.md#verify-the-receipt) pass. Check exact entry, slider, invalid values, town selection, return and both spending views.
- [ ] Check Tax Office, Assessor and appeals links. Verify both the reminder and checklist say what they do before activation. No reminder, charge or filing occurs.
- [ ] Copy and print the household receipt. Confirm calculation basis and year on both. Test the correction note without GitHub.
- [ ] Check all budget source links, totals, the school search and the illustrative household notice. The Board link and “not a financial audit” remain visible.
- [ ] The host URL uses HTTPS. Check custom DNS, both certificates and redirect separately if connected.
- [ ] Keep fictional allocations isolated and labeled until the [sourced publication gates](PRD.md) pass. Preserve the original export privately and the deployable version in Git.

Provider references: [Vercel Git](https://vercel.com/docs/git), [static settings](https://vercel.com/docs/builds/configure-a-build), [Pro plan](https://vercel.com/docs/plans/pro-plan), [domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) and [Netlify Drop](https://docs.netlify.com/start/choose-your-path/).
