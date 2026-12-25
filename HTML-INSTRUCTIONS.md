# TownDollars HTML implementation

Follow [the current PRD](PRD.md) for the West Hartford preview. The December 17, 2026 export `towndollars-mockup.html` remains the original visual reference. Keep the calculator and budget in a single build-free `index.html` with embedded fonts, HTML, CSS and JavaScript. Separate the optional acknowledgment and appointment request. Preserve the warm paper receipt, green accent, clear numerals and light and dark themes. Avoid municipal seals, partisan framing and labels alleging waste or fraud.

## Identity

Use the TownDollars logo on every town view. The roof, receipt lines and torn edge are one mark. Keep the full name in the header and footer, the mark on the receipt and the single-color logo on both printouts. Give each home link an accessible name and hide decorative copies from screen readers.

The [source artwork](brand/) includes light and dark versions with outlined lettering. Keep the embedded vectors in sync so the logo works offline. Leave a quarter of the mark’s height clear around it. Use the standalone mark for small spaces and the dedicated 16-pixel artwork for the browser tab. Test both themes, print and shared-link previews after changes.

## Path through the site

1. Keep the town selector, My bill, Spending and About visible at phone and desktop widths. Put **Free appeal guide** at the upper right and link to the free appeal guide. Keep unavailable towns separate from West Hartford results.
2. Place manual entry beside the address label. Use **Check my assessment** for address lookup and **Compare bills** for local annual totals. Use the illustrative assessment example until a home is chosen. Keep the personalized receipt on the right at desktop widths and below on phones. **Check my next steps** leads to the free guide. The receipt spending link selects My share when an estimate exists.
3. Keep the Tax Office, Assessor and Board links together. The no-cost checklist covers the property card, comparable sales and requested corrections. The Board handles dates, forms and filing.
4. Start with the adopted General Fund and a Whole town / My share toggle. Provide direct links to town and school pages and a CSV with amounts, parent paths, stages and source editions. Keep the reminder preview and local correction note in the resources section.
5. Route `#about` to the mission, origins, independence and privacy commitments. Keep the copyright and “not a financial audit” visible in the shared footer.

## Input and calculation rules

- All lookups stay in memory. Search numbered residential records by street, abbreviated suffix, unit and PID. Use a listbox with expanded state, live counts, arrow navigation, explicit selection and Escape. Never infer a parcel from a fuzzy or ambiguous match. Reconcile all records with the source page. Hide previous figures immediately when editing a query.
- On selection, show the matching November 10 report page and parcel ID. Immediately fill prior and proposed market values, calculate the assessments and show the receipt. The editable rate defaults to 46.77 mills, cited to PDF page 470 of the adopted FY 2026–27 budget. If a later notice differs, **Edit values** changes this receipt only. Identify the specific edits, show the baseline and support **Restore town values**. Keep the original public report unchanged.
- Input whole dollars with optional commas or dollar sign. Preserve typed values between or beyond slider stops. Hide stale outputs on missing or invalid numbers. Show a comparison without tax if the rate is absent.
- Calculate assessments as market value × 70%. Show the changes in market and assessed value. Compute the annual estimate using only the earlier assessment ÷ 1,000 × matching real estate rate. Do not project tax with the October 2026 value. Exclude exemptions and credits and link to the actual bill. Divide the unrounded annual estimate by 12 or 365 for averages.
- Keep comparisons, calculations and source information in printed and copied summaries. Omit parcel IDs, resident addresses and personal information. Keep correction notes local unless shared deliberately.
- Keep each department in a single branch of the General Fund. Label actuals and adopted budgets by fiscal year. Trace every level to the PDF. Search schools by label or account. Allocate cents from the receipt estimate proportionally by parent, assigning residual cents to the largest fractional remainders. With no valid estimate use the labeled $500,000 example at the current rate. Keep the household view illustrative and explain pooled funds.

## Responsive and accessible acceptance

- At 390 × 844, check that the first screen exposes the address and both primary actions. Test from 320 CSS pixels through desktop and at 200% text size. Avoid horizontal scrolling, overlap and hidden focus. Check both color schemes.
- Aim for 24–28 px or larger for the annual amount, 16–18 px for primary tasks and 14–16 px for supporting copy at default scale. Use relative units, generous touch targets and clear spacing.
- Use semantic headings, a skip link, explicit labels, native controls, visible focus, pressed states and polite status notices. Respect reduced motion. Check that linked sections and keyboard focus clear the header.
- Separate chart segments visually. Pair colors with text. Target 4.5:1 contrast for ordinary text and 3:1 for large text, focus indicators and control boundaries.
- Test Tab, Enter, arrow keys, navigation, shortcuts, return, both views, invalid input, reminder, checklist, copy fallback, print and correction sharing. Check the two [reference receipts](README.md#verify-the-receipt), both category totals and the hosted page. Record physical-device, assistive technology and homeowner testing separately from simulations.

## Conversion clarity · Proposed release 1.14

In the valid assessment receipt, retain the free guide as the one primary action and expose a secondary text link to the evaluation when a proposed value exists. In the evaluation card, link directly to the existing fictional sample; the destination opens the sample details and retains the option to return to the package. No personalized claim about merit or savings. Package actions describe the opening notice and disclose that it costs nothing. Use a primary continue-without-saving action after the scope and limits, with the anonymous acknowledgment clearly optional below it. A failed receipt save still offers retry and continue without retrying. On the form, the existing explicit notification submit is primary. The free guide remains a visible text link; the exact scope and consent are unchanged.

## Package comparison and availability

Keep the package link in the free guide. Align prices on desktop. Provide quick jumps above the phone cards. Explain the questionnaire and human evidence review, the draft and exhibits, and the 30-minute discussion. Keep practice answers in memory only and clear them on a property change.

1. **Check availability** opens the selected package’s scope and price. Focus the disclosure heading. Show filing responsibilities, exclusions, absence of guarantees, private receipt details and 730-day retention before the optional unchecked box. Keep **View availability without saving** accessible. Choosing it sends nothing.
2. On production, a deliberate check sends only the package key, disclosure version, random reference and affirmative action. Announce progress and prevent duplicate submissions. Confirm the server response against the selected terms before showing success. Offline and preview hosts make personal copies only.
3. Advance to the availability heading on confirmation while the selected panel is active. Preserve the receipt download. If the user moved away, keep the result with that package and provide **Continue to availability** on return. On failure, offer **Retry and continue** with the same reference and keep the view-only path. Do not infer a successful save from a checked box.
4. Keep the selected price visible. Show the December closure until January 1 Eastern. Collect full name, email, required US phone and explicit email consent on a separate form. No preselection. Clear fields on package change. Confirm only a successful save. On failure retain fields for retry.
5. Test all packages, missing consent, invalid fields, repeated requests, keyboard use, phone and desktop, server failure and the free guide. No payment or booking.

## Color and meaning

Use dark red with a plus sign and a label for an assessed increase. Mark a higher estimate only relative to the original same-year receipt on a selected parcel. Show the comparison and clear it on restore. The adopted rate is never applied to the proposed market value. Use amber for increases in market value or adopted spending. Neither establishes a higher bill by itself. Keep standalone dollar amounts neutral, lower assessments green and prices independent of these signals. Test dark mode, enlarged text and high contrast.

## Release 1.11, December 18
The Tax dollars header link targets #budget at all widths. Keep the current bill and hypothetical rates distinct. Start the middle example at annual current gross estimate × 1,000 / proposed calculated assessment. Round rates to hundredths. Show annual and monthly changes, with positive changes in red and a text cue. Do not apply a scenario to budget allocations. Provide ungated downloads and an independent opt-in. Never send parcel values with a request. The Board source controls filing dates.

## Release 1.12
Use “Show yearly figures” in the General Fund breakdown. Open a category to see its own dated schedule, followed by its children. Yearly figures are whole-town dollars in either mode. Keep town appropriations separate from district comparison budgets, label actuals, and preserve missing values. Verify history with python3 tools/history.py town.pdf schools.pdf using the pinned PDF editions. Only use --write when rebuilding a reviewed ledger. Then synchronize with node tools/budget-build.cjs and run npm test.

### Year selection and partnerships
Use a dedicated Town partnerships page on the same website, linked from the header, About and footer. Explain the proposed collaboration, public trust, staff workload and resident participation without implying endorsement or sharing leads. In yearly view, let residents choose any nonempty subset of the four fiscal years, defaulting to the two latest. FY 2023–24 covers schools only. Show only selected years and compare changes only between two selected budgets. Return to the current receipt for My share. Keep the complete export labeled separately.

### Header navigation
Start with no current link on a fresh visit. Use aria-current for the visible section or standalone page, independently of the last hash. Hover must not mark a link current. Keep keyboard outlines on interactive controls, without framing a whole destination section. Check back/forward, direct links, repeated clicks, scrolling and return from a coming-soon town with python tools/navigation-uat.py.

### Feedback
The footer and budget corrections link to Share feedback at #feedback. Redirect legacy #corrections links in place. Keep at least 1rem between Send feedback and the print divider. Use the shared feedback form. Keep print and share local without contact fields. Only explicit submission sends the typed message, category, topic, name, email, version, permission and random receipt ID. Never prefill a parcel or household estimate.
