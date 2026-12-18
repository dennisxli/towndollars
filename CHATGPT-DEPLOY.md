# Deploy TownDollars

Use the existing GitHub repository and linked Vercel Pro deployment. The production branch is `main`. Keep the domain and Git connection intact. Follow [INSTRUCTIONS.md](INSTRUCTIONS.md), the [current PRD](PRD.md) and the [HTML instructions](HTML-INSTRUCTIONS.md).

Publish the reviewed site, matching disclosure function, versioned contract and dependency manifest together. Keep raw exports, credentials and resident records out of Git. Keep `/tools/` and `/supabase/` in `.vercelignore`. Do not run database migrations as part of a website deployment. Only the production domain saves anonymous disclosures to the private Vercel Blob store. Keep production-only TD_OPENINGS and CRON_SECRET server-side. The production build checks connectivity without creating a lead. The hourly purge removes expired requests. Install the migrations once in order and provision the token digest separately. Never commit credentials.

## Publication checks

- Run `node tools/packages/build.cjs` after package template changes. Keep the client and server disclosure text, package prices and version synchronized. Run `npm test` before release.
- Verify parcel source pages, the two household estimates, local amendments and restore, one-page print, budget toggles and the General Fund ledger. A revised town report or mill rate requires new review.
- Exercise **Check availability** on each package, followed by **View availability without saving**. Verify focus moves to the availability heading. Verify signup fields, notification permission, phone validation and no booking.
- Use previews and isolated tests to verify receipt download, retries with the original reference, duplicate clicks and returning to the selected package. Check that a background response cannot change a different package. Preview receipts stay local. In production, verify the view-only route and rejection of public reads. Test private write, read and expiry with synthetic records under `checks/` only. Never submit a resident acknowledgment as a deployment test.
- Keep checkout, paid priority, bookings and refunds disabled. Opening sales requires a separate release decision covering business identity, qualifications, permitted scope, customer support, payment provider, separate contact and payment consent, offer deadlines, decline and cancellation rules, refunds and retention.

## Reusable ChatGPT deployment prompt

```text
Deploy the approved TownDollars revision through the existing GitHub and Vercel connection. Read INSTRUCTIONS.md, PRD.md and HTML-INSTRUCTIONS.md first. Preserve the West Hartford receipt, sourced budget, illustrative household allocation, free appeal guide and “not a financial audit” disclaimer.

Run the publication checks in CHATGPT-DEPLOY.md. Test all three package paths, voluntary disclosure, retries, availability, rounding and date cutoffs. Keep the public release informational. Allow only voluntary opening requests. Keep checkout and filings disabled.

Verify the intended production commit, HTTPS and domain redirect. Report changed files, expected and observed tax estimates, mobile and desktop checks, unresolved issues and any remaining human decisions. Leave sign-in, account connections, purchases and DNS changes to the owner. Never request secrets in chat.
```

## Manual route

The owner handles sign-in, account permissions, purchases and DNS edits directly on the provider's screens. Stop at any of those prompts. Never send passwords, tokens, API keys or payment details in chat.

### A. One-off Netlify Drop preview

1. Unzip the GitHub download. Put `index.html`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` and the `brand/` folder together in an otherwise empty folder. Keep the artwork inside `brand/`.
2. Open [Netlify Drop](https://app.netlify.com/drop). If asked, sign in on Netlify. Drag the folder into the drop area. This can publish a public URL immediately.
3. Open the generated preview URL. Recheck the notices and controls. Future GitHub pushes do not update a manual upload.

### B. GitHub and Vercel for ongoing edits

1. In the [Vercel dashboard](https://vercel.com/dashboard), select the Pro team hosting TownDollars. If asked, choose **Log In → Continue with GitHub** and complete the provider's sign-in.
2. Open **Settings → Git** and check **Connected Git Repository** against the intended repository. For a missing connection, the owner selects **Connect Git Repository → GitHub** and confirms the intended repository. Keep unrelated connections intact.
3. Check **Framework Preset → Other** and the repository root. Use automatic installation and the build check in vercel.json. Keep the private Blob store connected and all credentials server-side.
4. Push reviewed changes to the approved branch. Never promote a temporary test build.
5. Open **Deployments**. Match the branch and commit to GitHub. Wait for **Ready**, open the deployment, and check whether the target is Preview or Production. A protected preview may ask the owner to sign in. Keep protection in place. Pushes to the production branch deploy to production, and other branches can be tested in preview.
6. For a reviewed preview that should go live, use **Deployments → selected deployment → … → Promote to Production** and review the target before confirming. Skip this if the intended commit is already in production. Recheck the production URL. For a bad release, revert the change in Git and verify the replacement deployment.

### C. Verify the existing Vercel domain

Vercel manages registration and DNS for [towndollars.com](https://towndollars.com/). The production project serves that address. [www.towndollars.com](https://www.towndollars.com/) redirects permanently to the root using HTTP 308. Routine releases require no domain purchase or DNS edits.

1. Open **Vercel → existing project → Settings → Domains**. Check both domain names on the existing production project. If either is missing, first confirm the team and project.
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
- [ ] Check the availability and email consent. Verify that viewing availability creates no signup or payment. Preserve the original export privately and the deployable version in Git.

Provider references include [Vercel Git](https://vercel.com/docs/git), [static settings](https://vercel.com/docs/builds/configure-a-build), [Pro plan](https://vercel.com/docs/plans/pro-plan), [domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) and [Netlify Drop](https://docs.netlify.com/start/choose-your-path/).
