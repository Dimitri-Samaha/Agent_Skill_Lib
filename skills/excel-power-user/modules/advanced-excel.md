Use this module for pivot tables, Power Query, dynamic arrays and formula errors.

## Formula errors
- #N/A: value not found (extra spaces → TRIM, numbers stored as text → VALUE, wrong range, approximate match).
- #REF!: deleted cells or a range that moved. #VALUE!: wrong type. #DIV/0!: empty or zero divisor. #SPILL!: something blocks the result area.
Fix the cause before hiding errors with IFERROR.

## Dynamic arrays (Excel 365, Google Sheets)
FILTER, SORT, UNIQUE, SEQUENCE, XLOOKUP, LET (name parts of a formula), LAMBDA for reusable functions. One formula can replace many copied ones.

## Pivot tables
Data as a clean table (one header row, no blanks, no merged cells). Rows, columns, values, filters; group dates by month; show values as % of total; refresh after new data; use slicers for easy filtering.

## Power Query (Get & Transform)
Import from files, folders, web or databases; steps to clean (remove columns, split, change types, fill down, unpivot, merge queries); load to a table; refresh next time with one click. Each step is recorded, so the cleaning is repeatable.
