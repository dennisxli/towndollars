# TownDollars HTML implementation

Use the December 17, 2026 export `towndollars-mockup.html` as the visual and interaction reference. Keep one build-free `index.html` with ordinary HTML, CSS and JavaScript. Preserve the warm paper receipt, green accent, clear numerals, compact language and light and dark themes. Avoid seals, partisan framing and red “waste” labels.

## Page order

The export determines the order and wording of the concept. The handoff's “Where did your town dollars go?” is the question behind the entry. The actual headline stays “Every town budget. Your dollars, explained.”

1. **Header and introduction.** Wordmark, concept badge, section links on wide screens, current town, headline and visible illustrative warning before the first input.
2. **Entry.** Address or town field, five-town selector, “See my receipt” and town chips. Never prefill a real street address in a public copy.
3. **Personal receipt and controls.** Town, illustrative fiscal year, market value, 70% assessment, mill rate, yearly estimate, monthly and daily equivalents, budget, school share and change. Pair the paper receipt with “Make it yours,” the value controls, view toggle, West Hartford rationale and concept actions.
4. **Budget.** Show schools, town or city services, debt and capital, benefits and insurance, and other or reserves. Pair the stacked bar with category names, explanations, changes, percentages and dollars.
5. **What changed and drivers.** Retain the three explanations and matching mock source labels. A sourced version needs three to five cards with dollar and percentage changes, explanation, year, fund, stage and page-level source. Leave unsupported metadata out of the demonstration.
6. **Next action and year at a glance.** Keep the Board of Assessment Appeals card beside the seasonal calendar. Use the export's explicitly mock date and assessor warning. Reserve a days-remaining clock for a verified date, time and zone. Cover grand list and elections, revaluation, appeals, hearings, adoption and bills.
7. **Same house, different town.** Compare five estimates in ascending order and mark the current town. Explain why mill rates alone mislead. For sourced comparisons disclose differences in services, exemptions, vehicle treatment, assessment bases and revaluation timing.
8. **Appeal and trust.** Property card, three to five comparable sales, then evidence before the deadline. Preserve packet and copy actions and the paired AI limits. Code calculates. Humans approve material facts.
9. **Closing and footer.** Keep the five-town test and return action, method, official source guidance, correction route, affiliation notice, illustrative labeling and “not a financial audit.”

## Behavior

- Use local `TOWNS` records. Default to West Hartford. Select or tap any town to update the header, field hint, receipt, budget, calendar, assessor text, changes, selected chip and comparison without resetting home value or view.
- “See my receipt” or Enter recognizes the town name locally. Match West Hartford before Hartford. With no recognized town use the selection. Clear the field and move focus to the receipt. No address lookup, network request or storage.
- The slider spans $200,000 to $1,200,000 in $10,000 steps and starts at $620,000. The numeric input permits whole dollars from $50,000. The typed value controls the estimate between slider stops or outside its range. The slider indicates the nearest supported stop. Incomplete or invalid input retains the last valid amount on blur.
- Update the estimate, category dollars and all five comparisons immediately. My share uses annual estimated tax. Whole town uses the illustrative budget in millions multiplied by 1,000,000. Change amounts without changing category weights. Keep change percentages distinct from budget shares.
- “Alert me” only displays a concept notice. No email, reminder, account or charge. Both packet buttons explain that nothing was charged or filed. The appeal shortcut moves to the steps. Copy only an explicitly illustrative town and receipt summary. If clipboard access is unavailable, display the text for manual copying.
- The return button selects West Hartford and focuses the entry. Keep all content usable without a network connection. No analytics, external data fetch, library, autoplay, backend, payment or live LLM.

## Calculation contract

| Output | Rule |
| --- | --- |
| Assessed value | Home market value × 0.70 |
| Annual real-estate tax | Assessed value ÷ 1,000 × selected illustrative mill rate |
| Monthly and daily estimates | Divide the unrounded annual value by 12 and 365 respectively |
| Category allocation | Selected total × category share ÷ 100. Shares must total 100%. |
| Comparison | Same market value and assessment rule for each town, using its own rate |

Compute with the supplied two-decimal mill rates. Keep factors in integers until division to avoid a half-dollar rounding error. Display whole dollars except for daily cents and show two mill-rate decimals. Floor category amounts and distribute leftover dollars by largest fractional remainder until they sum to the rounded total. The receipt illustrates spending proportions from a pooled budget. It cannot trace an individual dollar.

## Responsive and accessible acceptance

- Keep the receipt and deadline readable without horizontal scrolling from 320 CSS pixels through desktop. Stack cards on narrow screens. Keep labels, values, headings, controls, disclosure text and focus rings visible in both color schemes.
- Use semantic regions, heading order, explicit labels, native controls, discernible keyboard focus, a skip link, pressed states and polite status notices. Respect reduced motion. Ensure the header does not cover focused or linked content.
- Pair every chart with readable text. Distinguish selected towns and directions without relying on color. Target at least 4.5:1 contrast for ordinary text and 3:1 for large text and control boundaries.
- Test Tab, Enter, arrow keys, both views, chips, free text, alert, packet and copy fallback. Check the two [reference receipts](README.md#verify-the-receipt), both category totals and all navigation targets. Check the hosted URL separately on phone and desktop.
