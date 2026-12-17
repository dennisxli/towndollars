# Deploy TownDollars

Use GitHub for version history and Vercel Hobby for the non-commercial concept. The project name is `towndollars`, the source is [dennisxli/towndollars](https://github.com/dennisxli/towndollars), and the production branch is `main`. Use the existing project if it is already linked. Importing a second copy can leave two URLs serving different versions.

Keep the original export private. The repository version removes the prefilled street address, embeds the fonts, adds the audit disclaimer and corrects town matching. Use the committed page for previews. Do not upload a whole downloads folder or any credentials.

## Reusable ChatGPT deployment prompt

The original December 17 handoff follows. For future edits to this repository, supply the current `index.html` alongside the private export. Keep the existing seven files and the Vercel link.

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

1. Download the committed `index.html` into an otherwise empty folder. It must be at the folder root. Unzip a GitHub download before selecting the file.
2. Open [Netlify Drop](https://app.netlify.com/drop). If asked, sign in on Netlify. Drag the folder into the drop area. This can publish a public URL immediately.
3. Open the generated preview URL. Recheck the notices and controls. Future GitHub pushes do not update a manual upload.

### B. GitHub and Vercel for ongoing edits

1. In the [Vercel dashboard](https://vercel.com/dashboard), select the personal Hobby team. If asked, choose **Log In → Continue with GitHub** and complete the provider's sign-in.
2. If `towndollars` exists, open **Settings → Git** and check **Connected Git Repository**. It should read `dennisxli/towndollars`. If it matches, skip the import. If it is unlinked, choose **Connect Git Repository → GitHub**, find the exact repository and choose **Connect**. Do not disconnect a different repository without checking.
3. Only for a new project, use **Add New → Project → Import Git Repository**. Choose the GitHub account `dennisxli`, find `towndollars`, and click **Import**. If access is missing, the owner selects **Configure GitHub App → Only select repositories**, adds `dennisxli/towndollars` while preserving existing selections, then clicks **Save** or **Install**. Return to Vercel.
4. Set **Project Name** to `towndollars`, **Framework Preset** to **Other** and **Root Directory** to the repository root. Leave the **Build Command** override empty, no install command, no environment variables and the default static output at the root. **Deploy** can publish the production branch. Use it when ready to publish the clearly labeled concept.
5. Open **Deployments**. Match the branch and commit to GitHub. Wait for **Ready**, open the deployment, and check whether the target is Preview or Production. A protected preview may ask the owner to sign in. Keep protection in place. Pushes to the production branch deploy to production, and other branches can be tested in preview.
6. For a reviewed preview that should go live, use **Deployments → selected deployment → … → Promote to Production** and review the target before confirming. Skip this if the intended commit is already in production. Recheck the production URL. For a bad release, revert the change in Git and verify the replacement deployment.

### C. Custom domain, only after a working preview

1. **Purchase is separate.** If the domain is not already owned, open [Porkbun](https://porkbun.com/), search for `towndollars.com`, and check the exact spelling, current availability, initial cost and renewal price. If ready, select **+ → Checkout → Continue to Billing**. The owner completes registration, payment and any verification directly with Porkbun. No prior quote guarantees availability.
2. Open **Vercel → towndollars → Settings → Domains → Add Existing**. Enter `towndollars.com`, choose **Production**, then **Save**. Add `www.towndollars.com` if the first step did not add it. Choose one canonical host and redirect the other to it.
3. With Porkbun managing DNS, expand each domain's configuration in Vercel. Copy the exact **Type**, **Name** and **Value** shown for that project, including any requested ownership verification. If no records are shown, stop. Never use an IP address, target or verification token from a tutorial.
4. In **Porkbun → Account → Domain Management → towndollars.com → DNS**, choose **Add Record**. Alternatively use **Details → DNS Records → edit**. Map Vercel's type to **Type**, its relative name to **Host** (leave blank for the root), and its value to **Answer/Value**. Use **Add** for a new record or the pencil and **Save** for an existing record. Keep mail and unrelated records intact. If another provider is authoritative, make no changes at Porkbun.
5. Return to Vercel **Domains** and refresh verification. Wait for valid configuration and certificate issuance. Allow propagation time without repeated edits. Open both HTTPS hostnames in a private window. Verify the expected redirect, valid certificate, correct receipt page and no browser warnings.

## Launch checklist

- [ ] Latest intended Git commit matches the deployment and the environment is correct.
- [ ] Phone and desktop load without overflow, console errors or hidden keyboard focus.
- [ ] Both [calculation examples](README.md#verify-the-receipt) pass. Test town selection, slider, views, comparison, packet, copy and alert.
- [ ] The concept badge, illustrative notice, mock date warning and “not a financial audit” remain visible.
- [ ] The host URL uses HTTPS. Check custom DNS, both certificates and redirect separately if connected.
- [ ] Keep the mockup labeled until the [sourced publication gates](PRD.md) pass. Preserve the original export privately and the deployable version in Git.

Provider references: [Vercel Git](https://vercel.com/docs/git), [static settings](https://vercel.com/docs/builds/configure-a-build), [Hobby limits](https://vercel.com/docs/plans/hobby), [domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain), [Netlify Drop](https://docs.netlify.com/start/choose-your-path/), [Porkbun purchase](https://kb.porkbun.com/article/212-how-to-register-a-domain-at-porkbun) and [DNS](https://kb.porkbun.com/article/231-how-to-add-dns-records-on-porkbun).
