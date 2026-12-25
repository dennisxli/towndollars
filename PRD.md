# TownDollars product requirements

## Current requirements · Release 1.13 · December 24, 2026

This summary governs conflicting historical instructions below. Release 1.12 remains the baseline. The older concept, deposit, optional-phone and terms-only descriptions are historical. Release 2 and 3 gates apply before expansion. No municipal partnership, endorsement or town-branded version is authorized.

### Resident journey
- Keep one independent website and the homeowner headline. Use neutral assessment guidance. Give residents a direct, ungated link to the Board alongside Optional professional assistance. Use a dedicated Town partnerships page on the same website, linked from the header, About and footer. Explain the proposed collaboration, public trust, staff workload and resident participation without implying endorsement or sharing leads. In yearly view, let residents choose any nonempty subset of the four fiscal years, defaulting to the two latest. FY 2023–24 covers schools only. Show only selected years and compare changes only between two selected budgets. Return to the current receipt for My share. Keep the complete export labeled separately. Prices and contact permissions are unchanged.
- West Hartford first. Keep other towns marked coming soon. From the header, reach My bill, Your tax dollars, About, town selection or the free appeal guide. Support phones, keyboards, zoom, print, dark mode and plain-language corrections.
- Search the local November 10, 2026 snapshot, show source page, change values locally or restore. Calculate assessment as 70% of market value and annual gross tax as assessment divided by 1,000 times mill rate. Use 46.77 mills for FY 2026–27 on prior values. Compare actual bills separately. Show editable break-even examples, annual and monthly differences, never predict the new rate.
- Show the owner-approved February 22, 2027 Board filing date with official instructions and expiry. Keep the checklist, calendar file, sample evaluation and service comparison free. Only the town decides appeals. Retain independence, no legal or appraisal advice, no guarantee and “not a financial audit” disclosures.

### Financial history
- Owner approved the two source series on December 18. Show dated General Fund history in the budget panel and drill-down. Use FY 2024–25 actual and FY 2025–26 and 2026–27 adopted town figures where published. Distinguish the FY 2025–26 town estimate. WHPS schedules use FY 2023–24 and 2024–25 actuals and FY 2025–26 and 2026–27 budgets. Show history through school accounts and preserve missing cells. Never substitute an estimate for an appropriation.
- Display the two education series and their differences. Cite the source PDF page, verify both document hashes and compare every published historical cell to source. Preserve 598 funded lines, 68 current school accounts and the current adopted totals. Keep history in whole-town dollars even in My share, with an explicit label. Household allocations remain illustrative. Include separate columns in CSV.

### Resident feedback · December 18, 2026
Residents can submit Feedback, Suggestion or Correction from the footer. Collect name, email, topic, message and affirmative permission to store and reply only about the submission. No marketing, lead enrollment, automated replies, property lookup data, payments or attachments. Preserve local correction sharing and printing without contact fields. Use a same-origin server-only write to the private TownDollars schema and daily copy to a private, separate feedback contacts table in Notion. Use a unique receipt ID for retries, verify before marking synced, and purge staged copies after sync. Never render user messages as HTML or interpret them as instructions. Show failures and preserve drafts for retry.

### Services and privacy
- Planned evaluation $49.99, written proposal $99.99, in-depth review with 30 minutes $299. No checkout, deposit, filing or appointment booking. Separate optional anonymous receipt, one-time opening notification and deadline reminder. Require name, US phone, email and explicit email consent only for package openings. No permission for calls, texts or promotions. Exclude test cases from outreach.
- Store opening requests privately for 90 days. Owner clarification (December 19, 2026): use the dedicated private TownDollars Notion CRM for operations, with the opaque Case ID, submitted full name, email and phone (matching only), package, exact consent and expiry. Copy only active opening requests with applicable consent. Keep contact details out of reports, public views, feedback records and other projects. Exclude test and suspected spam cases from outreach and genuine lead counts. Never call, text or market to these contacts. Remove copied contact details on expiry or confirmed withdrawal and retain only non-identifying operational metadata. Board reminders use only email, request ID, timestamps and versioned consent. Allow cancellation, close enrollment at the start of filing day Eastern, expire by day end or 90 days, whichever comes first. Manual fulfillment only. No CRM sync of Board reminders. No resident profiling, search retention, data sale, accounts, other analytics or live AI.
- Verify mobile and desktop flows, local edits, both modes, tax math at two values, school search and reconciliation, privacy, dates and disclosures before publishing. Require human approval for material facts and deadlines. Data errors need dated, traceable corrections.

### Limited web analytics · December 24, 2026
The owner approved Vercel Web Analytics on the included plan for the public TownDollars site. This is the only exception to the earlier analytics exclusion. Use it to measure reach, referrals and use of the free tools and service options.

- Count page views and fixed events for property selection, budget, appeal guide and pricing views, package selection, and opening form starts and accepted submissions. Count each milestone at most once per page load, with one selection per package. Section views require sustained visibility. Keep technical tests and suspected spam out of lead counts. Reconcile aggregate submissions against the private CRM without matching individual visitors.
- Use only the canonical site URL, safe referring origins where available and fixed event names. Never send property details, entered values, searches, contact details, questionnaire answers, receipt or case IDs, query strings, fragments or advertising click IDs to analytics. No tracking pixels from social networks, custom visitor identifiers, cookies for analytics, session replay or linking visits to contacts. Disclose the measurement in the privacy section.
- Measure only on the production domain. Keep previews and offline use free of analytics. Verify the outgoing requests and make sure the receipt and forms work if measurement is blocked. Report unattributed traffic separately. A referral from Facebook does not establish which post a person saw.

## Proposed release 1.14 · Conversion clarity · December 25, 2026

Owner approved preparing this conversion test. Release 1.13 remains live until the revised journey is reviewed and production intake is healthy. The goal is to increase voluntary opening notifications, not to test purchases while bookings are closed.

- After a valid proposed assessment is displayed, ask whether the value looks reasonable. Keep the free appeal guide the only primary action on the receipt; provide a quiet link to the planned $49.99 written evaluation. Do not assess appeal merit, imply savings, or use the search or values in analytics or intake.
- Make the existing fictional sample evaluation directly accessible from the evaluation package. Show the specific written deliverable and the limits of the evidence, without requiring a signup. Keep the free guide and official filing route prominent.
- Label package actions as opening notifications, not bookings. State there is no payment or purchase commitment. After the scope and limits, make continuing to the notification form without saving an acknowledgment the primary action; saving the anonymous acknowledgment remains separate and optional. Keep the exact consent wording, versions, prices, required fields, retention, privacy controls and server contracts unchanged.
- Baseline for the first test: 102 pageviews, 86 distinct visitors, 66 property selection events, 51 guide views, 17 pricing views, zero observed package selections or form starts through December 25 at 9 a.m. Eastern. Not a person-level funnel or confirmed Facebook attribution. Review the next 100 visitors' aggregate signals using only existing fixed production events. No tracking additions, advertising spend, price changes, payments, or automatic outreach.
- Gate production on a successful intake health check and owner review. Run the existing calculation, budget, privacy, disclosure and navigation tests, plus the new contextual receipt, sample and opening-notification paths on phone and desktop. Preview never sends data or analytics.

## Release history and detailed requirements

A resident should be able to explain a town budget like a receipt. Public PDFs scatter the evidence across fiscal years, funds and versions. A household needs a dollar amount, a reason for the change and a chance to act while the decision is open.

**Two-minute test.** How much do I pay? Where does it go? What changed and why? Which decision or deadline comes next, and what can I do?

## Users

| Resident | Job to be done |
| --- | --- |
| Homeowner | Understand the bill, check the assessment and avoid missing a deadline. |
| Parent | Find the school share, per-pupil context and budget vote. |
| Prospective or new resident | Compare the same home across towns with different services. |
| Engaged resident or reporter | Trace changes to source pages and eventually download the underlying data. |
| Renter, later | Understand services and indirect costs without presenting the owner's tax receipt as the renter's direct bill. |

## Release 1 · West Hartford concept

Test comprehension and interest with one static page. West Hartford is the only sample receipt. No town has verified coverage in this release.

**Required**

- Open directly on West Hartford. Put the exact home market value, quick slider, annual estimate and a link to the real bill together. Keep the sample warning above the input. Move the selector and town shortcuts under “Change town.” Remove the address prompt.
- Explain which line on a notice to use and why the calculator applies 70%. Show assessment, illustrative fiscal year and mill rate, annual tax and average monthly and daily amounts. Never infer a personal change from one value.
- Use an exact typed value even between slider stops or beyond their range. Explain slider approximations. Keep invalid entries, show the correction needed and prevent a stale calculation being mistaken for a new receipt.
- Put My share and Town budget (the whole town) above the breakdown. Label share of spending separately from the annual change in each category. Place a mock source beside each of three explanations.
- Link residents directly to the Tax Office, Assessor and Board of Assessment Appeals. Withhold unverified dates. Show the seasonal calendar as guidance only. Identify the checklist and reminder as previews before activation. Neither action submits, schedules, charges or files anything.
- Make it easy to navigate on a phone, use a keyboard, enlarge text and print a one-page household receipt or copy a summary with its sample label and year. Include a way to prepare and share a correction without a GitHub account. Keep editorial limits, allocation method, independent status and “not a financial audit” visible or easy to find.

**Excluded** are parcel lookup, address storage, accounts, analytics, email collection, payments, applications, filing, live AI, a server and a database. No unlabeled illustrative facts, automated accusations or decisions about appeal merit.

**Gate.** Observe five West Hartford homeowners for two minutes each without coaching. At least four must explain their receipt, biggest change and next deadline. At least two must ask to be notified when reviewed data is available. Record interest during interviews. The mock alert collects nothing. Technical verification cannot substitute for this study.

**Homeowner study after the UX revision.** Include at least two residents aged 65+ and working-age homeowners. Use a fictitious notice with both market and assessed values. While the date is withheld, record finding the official verification route separately and repeat the deadline task with a verified date before a sourced release. Retest any confusion about official bills, filing or alert registration. Keep results anonymous.

### West Hartford rollout · December 17, 2026

The public preview now covers West Hartford only. Keep the original five-town concept in project history. The selector, shortcuts and comparison must mark Glastonbury, Farmington, Hartford and Simsbury “Coming soon.” Do not calculate or expose figures for them. A request for an unavailable town must explain its status without showing a mismatched receipt. Switching back restores the West Hartford estimate and the user's home value.

Keep the West Hartford receipt illustrative until the following review gates pass. Show official sources separately from estimates, link the assessor and appeals board, and withhold unverified dates. Preserve the two-minute homeowner test and record outstanding evidence. The next release uses the FY 2026–27 adopted General Fund, its FY 2025–26 adopted baseline and a separate FY 2026–27 proposal. Never infer a bill from a subsequent revaluation using an earlier fiscal year's rate. Other towns need their own comparable, approved data before activation.

## Release 1.5 · Find a home and understand an assessment

Owner direction, December 18, 2026. The address search, automatic report values, editable receipt and informational package comparison supersede the earlier directory-only release. Keep the free explanation and appeal guide independent of paid services. No transaction or filing workflow is authorized.

**Start with a decision.** Keep the West Hartford receipt and offer two prominent actions, “Understand my tax bill” and “Appeal my assessment.” Visitors can enter an address, use values from their own notice, or read the free appeal guide. Keep the town selector, keyboard controls, receipt print and copy, spending views, corrections and a standalone About view. Include © 2026 TownDollars, independent status and “not a financial audit.” Do not claim incorporation, professional affiliations, credentials, a completed review or guaranteed savings. Avoid generic preview copy. Identify every example at the point of use and on copied or printed output.

**Report autofill.** The owner requested direct use of the town report on property selection after the comparison preview. Limit this release to the reviewed November 10, 2026 report and the matching fiscal year rate used in the test receipts. The only published parcel fields are location, parcel ID, source page, prior market value and proposed market value. Include only numbered residential records, collapse repeated parcel IDs and fail on conflicts. Reconcile every row with the source. Explicitly select one PID when several parcels share an address. Do not send or save search queries.

**Resident edits.** Immediately display both values on selection, link to the matching report page and show how to amend the numbers locally. Give a clear restore action for the original values and rate. A revision in the browser never edits town records. Distinguish the source figures, calculated assessments and user changes in the receipt and its print and copy versions. A new source edition or tax rate requires review and human approval before publication.

**Comparison.** Show prior and proposed market values, calculated assessments at 70%, dollar and percentage differences and the source page. Never infer an appeal outcome. The November 10 report records market values for the October 1, 2026 revaluation. It can change after review. Prior values are a starting point, not proof of the current bill. For FY 2026–27 use only the October 2025 Grand List and corresponding real estate rate. Support correcting the taxable inputs from the resident's own records. Never apply the prior rate to the later revaluation. An increase in value is not a forecast of the next tax bill. Distinguish the gross estimate from exemptions, credits, interest, payments or a balance due.

**Appeal support and packages · December 18, 2026.** Place a prominent “Get appeal help” action at the upper right. From the comparison, offer an empathetic path to check a disputed value without judging the assessment or promising savings. Give residents a free evidence checklist, the official filing route and an optional link to compare packages. Vercel Pro is confirmed for the TownDollars project.

Show the owner’s proposed evaluation at $49.99, simple appeal proposal at $99.99 and in-depth review with a 30-minute consultation at $299. Clearly show what each adds and that bookings have not opened. No preferred tier, sale, booking form, lead capture, deposit or claim that the team has reviewed a property. The reservation exercise remains private.

**Booking limits.** In the private prototype a resident may select a service and rehearse a reservation locally. No live calendar, down payment amount, card entry, personal information, submission, hold, representation or filing. Distinguish the service price from any future deposit. Before commercial launch confirm the business identity, team qualifications, permitted scope of paid services, data reuse, suitable hosting, provider availability, consent, cancellation and refund terms and payment handling. Get a separate go-ahead for bookings and charges.

**Acceptance.** Independently compare all source rows and page references. Check abbreviated streets, letter suffixes, condo units, duplicates, no match, keyboard selection, clear and switch property, manual entry, responsive layout, both bill and appeal routes, notices, print, and no personal data in URLs, storage, logs or outbound requests. Verify two household calculations and withhold unreviewed spending allocations. Serve all other towns as coming soon.

## Release 1.6 · Dated budget explorer and appeal disclosures

Owner authorization, December 18, 2026. Publish the $387,312,715 FY 2026–27 adopted General Fund, the $226,156,566 school portion, supporting reconciled figures and explicitly illustrative household shares. Save anonymous receipts in private Vercel storage. Select a 730-day expiry for this preview, label it and revisit it before bookings. Use red for adverse changes with a clear baseline and amber for context-dependent increases. Do not turn a proposed value or spending increase into a claim that a bill will rise.

This limited change replaces the sample breakdown, informational-only package copy and blanket restriction on recording a disclosure in 1.5. All other launch gates stay in place.

- Publish West Hartford’s FY 2026–27 adopted General Fund after owner confirmation of the figures. Record the two adopted years, fund, stage, source pages, dates and correction history. Link the district's General Fund accounts back to the town education line. Stop at the last supported line. Reconcile all dollars at each level and provide a downloadable ledger. Keep prior-year adjustments separate. An appropriation is a spending plan. Actual expenditures require their own year and column.
- Keep My share clearly illustrative. Apply the spending mix proportionally to the current estimate on the prior value or a labeled example. Explain pooled funding, rounding, source limitations and pending finance review. This preview grants no approval of an allocation method, peers, deadlines or full Release 2.
- Make “See appeal options” lead directly to a phone-friendly comparison with an independent free path. Specify questionnaire, human evidence review, factual draft, supporting materials and consultation. No automated judgments, legal services, guarantee or unsupported credentials. State that openings are closed and a future reservation deposit is planned at $10. No payments, reservations, leads, document uploads or transmission of questionnaire responses. Retain the 1.5 commercial gates.
- Show the limits of the selected service next to an optional unchecked acknowledgment. Offer an exact dated copy to the visitor. With owner approval only, permit one same-origin function and private storage for anonymous records of affirmative acknowledgment. Include receipt ID, server time, version, wording, selected package and price, action and a verification digest. Disclose retention before the click. Reject unrecognized data. Exclude names, addresses, device identifiers, searches, values, supporting evidence and questionnaire answers. No public record lookup. A local copy alone is not a business record. An anonymous record cannot authenticate a person, promise admissibility or serve as booking or payment consent.
- Recheck desktop, narrow screens, keyboard, large text, correction and print flows, both calculations, toggle behavior, all subtotals, disclosure failure and closed booking state. Gate public changes on owner scope. A technical test is never a resident acknowledgment.

## Release 1.10 · Assessment-first landing page

Owner approved the December 18 mockup for production. Use “My assessment went up. Will my taxes?” and one primary address action. Route to free guidance before optional packages. Distinguish proposed assessments from current estimated taxes. Mark the receipt example illustrative. Use the selected receipt for My share. Keep the general spending entry and official filing links.

Compare two user-entered annual bills locally in cents. Show annual difference, percentage against the earlier bill and monthly equivalent. Never save, send or infer causes from those amounts. Clear comparison inputs when changing properties or towns. Preserve the existing lead form, separate optional acknowledgment, consent, retention, private connections and free resources. Verify mobile, desktop, keyboard, print, both tax examples, changes in both directions and existing integrations before release.

## Release 1.9 · Opening form quality

Owner approved December 18. Supersedes optional phone in 1.8. Require a plausible full name, email and US phone. Allow Test Johnson only as a labeled test excluded from outreach. Phone is for matching requests only. Record the exact one-email permission, version, time and expiry. Mirror consent and case ID in the dedicated CRM. Never infer call, text or marketing permission. No profiles.

## Release 1.8 · Free opening notifications

Owner approved December 18, 2026. Supersedes the deposit and contact restrictions in 1.7 for this purpose only. Keep all three prices. After reviewing the disclosure, residents may request one email about the next opening for their selected package. Saving the anonymous disclosure remains optional. Require full name, email and separate affirmative email consent. Phone is optional and grants no calling or SMS permission. No marketing, checkout, automatic booking or appeal filing.

Store only the submitted contact fields, package, random case ID, server timestamp, consent text and expiration in private Supabase. Delete after 90 days. Never join with searches, questionnaire answers or anonymous receipts. Use the private CRM for follow-up with opaque IDs. Never expose the shared project's admin credentials. Confirm only after storage succeeds, handle retries and duplicate submissions, and keep the free guide available. The team handles appointment emails manually.

## Release 1.7 · Availability after disclosure

December 18, 2026. The owner replaces the proposed $10 reservation fee with a 50% refundable deposit for priority consideration. This release supersedes the availability and reservation restrictions in 1.5 and 1.6 only as specified here. It does not authorize taking money before the commercial gates are satisfied.

- Guide the resident through choosing a package, acknowledging its terms and seeing availability. On a successful save advance to a clearly labeled next step, including on phones. Move focus, preserve receipt access, offer a way back and provide an explicit retry with the same reference on failure. Keep the free guide and official filing route accessible, even if saving fails. Warn people to check deadlines independently.
- The owner reports no new openings through December 31, 2026. Expire the message at midnight Eastern on January 1. Never infer available capacity or claim a demand level from visitors or acknowledgments.
- Show price, proposed half deposit (round half cents up), credit and remaining balance. A deposit gives the first offer when a suitable opening becomes available. No appointment is guaranteed. If no opening is available, refund the full deposit to the original payment method. An acknowledgment is neither a priority request nor payment authorization.
- Until the payment provider, business identity, permissible scope, qualifications, contact, offer deadlines, cancellation terms and refund operations have been confirmed, keep checkout closed. No automatic balance charge. Require distinct consent to contact and separate confirmation of payment terms. Only a verified payment can earn paid priority. Retain the anonymous disclosure record independently.
- Owner clarification on December 18: publish availability and proposed deposit terms only. No contact capture, list enrollment, offer, reservation, payment, refund transaction or appointment occurs on the site. Give deposit holders first access to openings under the proposed terms. If no appointment has been offered, initiate a full refund by January 15, 2027. Retire the dated terms after January 15 Eastern. Do not imply when funds arrive. The team must finalize cancellation, decline and response rules before checkout.
- Test all three paths, both sides of the date boundary, acknowledgement failures, retries, duplicated clicks, no false bookings, receipt recovery, small screens, larger text and keyboard navigation. A technical test must never be recorded as resident consent, lead or charge.

### Private operations · December 18, 2026

The owner chose a private TownDollars schema in an existing Supabase project and a separate TownDollars CRM in Notion. The schema shares project administrators and infrastructure. Keep it outside the public API. Leave existing applications and their tables, records and permissions unchanged. Use Supabase for a versioned service catalog, availability, conditional deposit rules and future operational status. Use the CRM for consented customer relationships, offer follow-up and refund tracking. Keep the public release terms-only. Do not enroll contacts, migrate anonymous disclosures, infer interest from searches or connect visitor data to either store. Use an opaque internal case ID for future reconciliation. No names, property addresses, email, payment credentials or resident documents in the operational database. No write access for public clients. No signup, CRM sync or checkout until specifically enabled. The private disclosure store remains independent.

## Release 2 · One real West Hartford budget cycle

Publish a single fiscal cycle after review. Register the official budget versions, mill rate, grand list, assessor materials, meeting notices and agendas. Separate proposed, adopted, amended and actual amounts. Preserve original labels and map them to comparable categories. Show the source and stage beside each material change. Use a publication checklist and a dated, public correction log.

Verify hearings, town meetings, referenda and appeals against official records within 24 hours before publication and again before the event or deadline. Show the action route, owner and last verification. Suppress stale deadlines and countdowns. Offer email alerts only after a separate signup and consent process exists.

| Publication gate | Evidence required |
| --- | --- |
| Dollar reconciliation | At least 95% of displayed general-fund dollars reconcile to official totals. Show the balance as unclassified. |
| Provenance | 100% of material figures carry a source, page, fiscal year, fund and stage. |
| Deadlines | Zero material errors. Record both verification checks. |
| Method and peers | A government-finance reviewer or equally qualified reviewer signs off on the allocation and peer set. |
| Corrections | Date each correction and publish it the same day. Keep the prior value and rationale. |

## Release 3 · Assessment appeal helper

Help a homeowner check the property card, gather recent comparable sales and prepare evidence before the verified deadline. Show the origin of each assessment, sale, adjustment and calculation. Offer a do-it-yourself packet first. Clearly state that the helper does not predict an outcome and provides no legal advice.

**Gate.** A human reviews each packet, its evidence and deterministic math. Obtain Connecticut legal review before any referrals, contingency fees or representation. Any paid or filing workflow requires a separate release decision. Nothing in the concept files, charges or represents a resident.

## Minimum records for sourced releases

These describe future publication records. Release 1 uses only a local JavaScript object.

| Record | Required fields |
| --- | --- |
| Source | URL or document ID, publisher, retrieval timestamp, content hash, fiscal year, document type, stage and version |
| Figure | Town, fiscal year, stage (proposed, adopted, amended, actual), fund, original label, canonical category, amount, unit, source URL or document, page and table or cell when available, retrieval date, reviewer, status, correction history |
| Deadline | Town, responsible body, event type, date, time, time zone, agenda item, official source, action route, last verified time and owner |
| Publication or correction | Source version, approved value, previous value if changed, reviewer, timestamp and reason |

Register the source, parse structured files first, retain page coordinates for extraction, and check subtotals, fund totals, units, years, duplicate transfers and outliers. A reviewer approves material records before deterministic calculations. Record what was published and when.

## LLM limits

No model runs in the concept. In later work an LLM may find and classify documents, propose OCR tables with coordinates, suggest mappings, flag version changes and candidate dates, summarize or translate approved data, and triage corrections. Answers must cite approved records and decline unsupported questions.

Code calculates taxes, receipts, comparisons, rankings and savings. Humans resolve ambiguous funds, years and stages, review peers, causal claims, names, vendors, deadlines and appeals, and approve material numbers. A model cannot establish waste or fraud, judge merit, give legal advice, guarantee a vote, submit forms, bypass access controls or act as a resident. Sensitive claims require editorial and legal review.

## Boundaries and risks

Keep basic transparency free. No national launch, general web chatbot, advocacy, partisan targeting or sale of resident, address or political-action data. Link to official records and keep editorial decisions independent of sponsors.

| Failure | Mitigation |
| --- | --- |
| A wrong figure or deadline costs trust | Require provenance, repeat deadline checks and same-day corrections. |
| A receipt implies assurance or traced payments | Explain pooled revenue, mark estimates and retain the audit disclaimer. |
| Comparisons hide different services or tax bases | Disclose differences beside the comparison and let residents adjust peers in a sourced release. |
| The name sounds like a gift card or currency | Check trademark and local “Downtown Dollars” confusion before public launch. |
| Expansion overwhelms review | Prove one town, one cycle and one action first. Track review time from the first town. |

## Release 1.11 · Homeowner decision guide, December 18, 2026

Owner authorized the ten priority changes and approved the Board’s February 22, 2027 filing date for the October 2026 Grand List. This section supersedes earlier headline, scenario and reminder restrictions only for this flow. Keep the prior-value receipt and actual bill comparison separate. Show illustrative changes against the current gross estimate at three explicit hypothetical rates around an editable reference, never a prediction. No scenario affects the budget. Suppress the deadline after the filing day in Connecticut and retain the official Board link. Recheck at release and before filing. Include the independent software and expert network disclaimer sitewide.
Provide a free local checklist and calendar reminder. Allow a separate optional one-time Board reminder request by email only with affirmative consent. No marketing, phone, package, address or account. Save normalized email, exact versioned consent, receipt ID, request and expiry timestamps privately in towndollars, delete within 90 days or by cutoff, whichever comes first. Manual fulfillment only with owner approval. No appointment CRM sync. Allow cancellation. Keep an illustrative report, DIY comparison, planned services and founder context visible without signup. Test both screen sizes, invalid and withdrawn consent, duplicates, errors, tax examples, both budget modes and expiry behavior.
