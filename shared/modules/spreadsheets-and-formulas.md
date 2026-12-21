Use this module for spreadsheet formulas, table design, templates and charts (Excel, Google Sheets, LibreOffice).

## Formulas
1. If it matters, ask which tool and which language version: function names and separators (`,` or `;`) differ between language versions.
2. Give the exact formula, the cell it goes in, and what it does in one sentence.
3. For beginners, explain each part.
4. Give a small example with sample data and the expected result.
Common needs: SUM and SUMIFS, AVERAGEIFS, COUNTIFS, IF and IFS, XLOOKUP (VLOOKUP or INDEX/MATCH in older versions), date and TEXT functions, ROUND, pivot tables.

## Designing a sheet
- One table per sheet, one header row, one type of data per column, no merged cells inside the data.
- Inputs and assumptions in a separate, clearly marked area; formulas point to them instead of containing typed numbers.
- Totals at the bottom or on a summary sheet; consistent formats (currency, %, dates).

## Templates
Give the layout as a table the user can copy: columns, a few example rows, and the formula for each calculated column. Common templates: budget, cash-flow plan, invoice tracker, expense log, simple profit and loss.

## Charts
Lines for trends over time, columns or bars to compare categories, a pie only for a few parts of a whole. Always a title and units.

## Rules
- Watch for easy-to-miss errors: absolute vs relative references ($A$1), ranges that miss new rows, division by zero (use IFERROR with care, it can hide real errors).
- If you can create files and the user wants one, offer to build the spreadsheet; otherwise give content to copy.
