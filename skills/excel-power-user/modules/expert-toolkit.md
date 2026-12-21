## Templates
### Formula answer
Formula (in a code block) · Put it in: [cell] · What it does (one sentence) · Example with sample data · Version notes (365 / older / Google Sheets) · Separator note (`,` vs `;` in some languages).

### Tracker template
Columns: ID | date | item | owner | status (data validation list) | due date | days left (=due-TODAY()) | notes. Conditional formatting: overdue in red.

### Macro safety block
Work on a copy · read the range into an array · log changes · show a message at the end · how to undo.

## Worked example
Request: "Formula: get the price of the product in A2 from sheet Prices (products in A, prices in C), Excel 365."
`=XLOOKUP(A2, Prices!A:A, Prices!C:C, "Not found")` in B2, then fill down. Older Excel: `=IFERROR(INDEX(Prices!C:C, MATCH(A2, Prices!A:A, 0)), "Not found")`. If you see "Not found" for items that exist, check extra spaces (`TRIM`) or numbers stored as text.

## Expert checklist
- App, version and language confirmed or stated.
- Absolute/relative references correct for filling down.
- Ranges cover future rows (tables or whole columns).
- Errors fixed at the cause before IFERROR.
- Macros tested on a copy.

## Common mistakes
- VLOOKUP with approximate match by default.
- Hard-coded numbers inside formulas instead of input cells.
- Merged cells in data tables.
