# TownDollars HTML implementation

Follow [the current PRD](PRD.md) for the West Hartford preview. The December 17, 2026 export `towndollars-mockup.html` remains the original visual reference. Keep a single build-free `index.html` with embedded fonts, HTML, CSS and JavaScript. Preserve the warm paper receipt, green accent, clear numerals and light and dark themes. Avoid municipal seals, partisan framing and labels alleging waste or fraud.

## Identity

Use the TownDollars logo on every town view. The roof, receipt lines and torn edge are one mark. Keep the full name in the header and footer, the mark on the receipt and the single-color logo on both printouts. Give each home link an accessible name and hide decorative copies from screen readers.

The [source artwork](brand/) includes light and dark versions with outlined lettering. Keep the embedded vectors in sync so the logo works offline. Leave a quarter of the mark’s height clear around it. Use the standalone mark for small spaces and the dedicated 16-pixel artwork for the browser tab. Test both themes, print and shared-link previews after changes.

## Path through the site

1. Keep the town selector, My bill, Packages, Spending and About visible at phone and desktop widths. Put **Get appeal help** at the upper right and link to the free appeal guide. Keep unavailable towns separate from West Hartford results.
2. Place manual entry beside the address label. Follow the search field with one full-width **Understand my tax bill** button and an outlined **Appeal my assessment** link. Link back to the appeal guide from the calculated receipt. Show the paper receipt alongside on desktop and below on phones.
3. Keep the Tax Office, Assessor and Board links together. The no-cost checklist covers the property card, comparable sales and requested corrections. The Board handles dates, forms and filing.
4. Offer town budget links and a separate, labeled example that never uses a visitor's address or household amount. Show the spending toggle within that example. Keep the reminder preview and local correction note in the resources section.
5. Route `#about` to the mission, origins, independence and privacy commitments. Keep the copyright and “not a financial audit” visible in the shared footer.

## Input and calculation rules

- All lookups stay in memory. Search numbered residential records by street, abbreviated suffix, unit and PID. Use a listbox with expanded state, live counts, arrow navigation, explicit selection and Escape. Never infer a parcel from a fuzzy or ambiguous match. Reconcile all records with the source page. Hide previous figures immediately when editing a query.
- On selection, show the matching November 10 report page and parcel ID. Immediately fill prior and proposed market values, calculate the assessments and show the receipt. The editable rate defaults to 46.77 mills, cited to PDF page 470 of the adopted FY 2026–27 budget. If a later notice differs, **Edit values** changes this receipt only. Identify the specific edits, show the baseline and support **Restore town values**. Keep the original public report unchanged.
- Input whole dollars with optional commas or dollar sign. Preserve typed values between or beyond slider stops. Hide stale outputs on missing or invalid numbers. Show a comparison without tax if the rate is absent.
- Calculate assessments as market value × 70%. Show the changes in market and assessed value. Compute the annual estimate using only the earlier assessment ÷ 1,000 × matching real estate rate. Do not project tax with the October 2026 value. Exclude exemptions and credits and link to the actual bill. Divide the unrounded annual estimate by 12 or 365 for averages.
- Keep comparisons, calculations and source information in printed and copied summaries. Omit parcel IDs, resident addresses and personal information. Keep correction notes local unless shared deliberately.
- The sample spending view uses a fictional budget and separate example inputs. Use largest remainders to make rounded categories add up. A real allocation remains gated by the PRD. Never place the commercial reservation draft on the free site.

## Responsive and accessible acceptance

- At 390 × 844, check that the first screen exposes the address and both primary actions. Test from 320 CSS pixels through desktop and at 200% text size. Avoid horizontal scrolling, overlap and hidden focus. Check both color schemes.
- Aim for 24–28 px or larger for the annual amount, 16–18 px for primary tasks and 14–16 px for supporting copy at default scale. Use relative units, generous touch targets and clear spacing.
- Use semantic headings, a skip link, explicit labels, native controls, visible focus, pressed states and polite status notices. Respect reduced motion. Check that linked sections and keyboard focus clear the header.
- Separate chart segments visually. Pair colors with text. Target 4.5:1 contrast for ordinary text and 3:1 for large text, focus indicators and control boundaries.
- Test Tab, Enter, arrow keys, navigation, shortcuts, return, both views, invalid input, reminder, checklist, copy fallback, print and correction sharing. Check the two [reference receipts](README.md#verify-the-receipt), both category totals and the hosted page. Record physical-device, assistive technology and homeowner testing separately from simulations.

## Package comparison

The site includes **Packages** to navigation, **Compare packages** next to the appeal link and a link from the free appeal guide. Show the three prices in parallel on larger screens. Provide a compact list of jump links above the stacked phone cards. Each card explains what the service includes and what evidence to gather. Keep these links local. No booking, outcome claim, data collection or submission. The package list is informational. Keep the free guide and official filing links accessible independently.
