# TownDollars product requirements

West Hartford first · Build handoff of December 17, 2026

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
