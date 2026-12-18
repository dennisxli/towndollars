# TownDollars HTML implementation

Follow [the current PRD](PRD.md) for the West Hartford preview. The December 17, 2026 export `towndollars-mockup.html` remains the original visual reference. Keep a single build-free `index.html` with embedded fonts, HTML, CSS and JavaScript. Preserve the warm paper receipt, green accent, clear numerals and light and dark themes. Avoid municipal seals, partisan framing and labels alleging waste or fraud.

## Identity

Use the TownDollars logo on every town view. The roof, receipt lines and torn edge are one mark. Keep the full name in the header and footer, the mark on the receipt and the single-color logo on both printouts. Give each home link an accessible name and hide decorative copies from screen readers.

The [source artwork](brand/) includes light and dark versions with outlined lettering. Keep the embedded vectors in sync so the logo works offline. Leave a quarter of the mark’s height clear around it. Use the standalone mark for small spaces and the dedicated 16-pixel artwork for the browser tab. Test both themes, print and shared-link previews after changes.

## Page order

1. **Header and navigation.** Open on West Hartford, CT. Keep the brand, section navigation on phone and desktop, and a “Change town” disclosure containing the native selector and town shortcuts. Omit address entry and lookup.
2. **Receipt and value controls.** Keep the illustrative warning above the input. Bring the exact home market value, quick slider, annual estimate and Tax Office link together. Show the illustrative fiscal year and mill rate, assessed value, and monthly and daily averages. Place copy and print actions by the receipt. Offer clear routes to the Assessor and Board of Assessment Appeals.
3. **Spending.** Put “My share” and “Town budget” immediately above the rows they change. Pair the bar with text for schools, town services, debt and capital, benefits and insurance, and other or reserves. Separate each dollar amount and share of spending from the annual change in that category.
4. **What changed.** Explain the three examples once each. Put each mock source with its explanation. Do not claim the resident’s bill rose or fell without a comparable prior bill.
5. **Official actions and calendar.** Direct residents to the Board for filing requirements, forms and dates, and the Assessor for property records. Withhold unverified dates and countdowns. Label typical seasons as guidance only. Keep the reminder and appeal checklist clearly marked as previews.
6. **Town comparison.** Show only West Hartford’s illustrative annual estimate. Explain why a mill rate alone cannot compare towns. Mark the other four towns “Coming soon” without a rate, bar or amount.
7. **Method and corrections.** Distinguish official records from sample figures. Explain pooled spending, software limits and human review. Keep the independent status, correction route and words “not a financial audit” easy to find. Keep future services secondary.

## Behavior

- Read town data locally from `TOWNS`. Label Glastonbury, Farmington, Hartford and Simsbury “Coming soon” in the selector, shortcuts and comparison. When selected, show the town’s availability and a keyboard-accessible return to West Hartford. Hide the West Hartford receipt, comparison, actions and associated navigation. On return restore the value and view.
- Tell residents to use the **market value** line. The calculator applies the 70% assessment factor. One mill is $1 per $1,000 of assessed value. Label monthly and daily amounts as averages. Direct residents to the town for the payment schedule. Never pair a later revaluation with an earlier rate.
- Start at $620,000. Accept whole-dollar entries of $50,000 or more, with optional dollar sign and correctly grouped commas. The quick slider runs from $200,000 to $1,200,000 in $10,000 steps. Keep exact typed amounts between steps and outside the slider range. Make any slider approximation clear to sighted and screen reader users.
- Preserve invalid text on blur. Identify the error and the required correction beside the field. Prevent the last valid estimate from appearing current or being copied or printed as a new receipt. Resume calculations when valid.
- Update the receipt, category amounts and comparison together. My share uses the annual household estimate. Town budget uses illustrative budget millions × 1,000,000. Keep weights fixed across views.
- Copy and print the **household** receipt even in Town budget view. Include the town, sample status and fiscal year. Provide a manual copy fallback and a one-page print layout.
- Explain before activation that no reminder will be scheduled and no appeal will be filed or charged. Preview the checklist in place. Cover the property card, three to five comparable sales and supporting evidence. Direct residents to the Board for actual filing.
- Let residents prepare and share a correction without a GitHub account. Ask for the town, item and public source. Exclude private details. Distinguish a local note from a submitted report. Keep GitHub optional.
- Keep the calculator usable offline. Do not add remote dependencies, analytics, a backend, stored addresses, signup, payments, filing or live AI.

## Calculation contract

| Output | Rule |
| --- | --- |
| Assessed value | Home market value × 0.70 |
| Annual real-estate tax | Assessed value ÷ 1,000 × selected illustrative mill rate |
| Monthly and daily estimates | Divide the unrounded annual value by 12 and 365 respectively |
| Category allocation | Selected total × category share ÷ 100. Shares must total 100%. |
| Comparison | Repeat the West Hartford annual amount. Do no math for unavailable towns. |

Compute with the supplied two-decimal mill rates. Keep factors in integers until division to avoid a half-dollar rounding error. Display whole dollars except for daily cents and show two mill-rate decimals. Floor category amounts and distribute leftover dollars by largest fractional remainder until they sum to the rounded total. The receipt illustrates spending proportions from a pooled budget. It cannot trace an individual dollar.

## Responsive and accessible acceptance

- At 390 × 844, check that the initial view shows the editable value and annual estimate together. Test from 320 CSS pixels through desktop and at 200% text size. Avoid horizontal scrolling, overlap and hidden focus. Check both color schemes.
- Aim for 24–28 px or larger for the annual amount, 16–18 px for primary tasks and 14–16 px for supporting copy at default scale. Use relative units, generous touch targets and clear spacing.
- Use semantic headings, a skip link, explicit labels, native controls, visible focus, pressed states and polite status notices. Respect reduced motion. Check that linked sections and keyboard focus clear the header.
- Separate chart segments visually. Pair colors with text. Target 4.5:1 contrast for ordinary text and 3:1 for large text, focus indicators and control boundaries.
- Test Tab, Enter, arrow keys, navigation, shortcuts, return, both views, invalid input, reminder, checklist, copy fallback, print and correction sharing. Check the two [reference receipts](README.md#verify-the-receipt), both category totals and the hosted page. Record physical-device, assistive technology and homeowner testing separately from simulations.
