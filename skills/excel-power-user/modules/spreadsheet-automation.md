Use this module to automate spreadsheet tasks.

## Choosing the tool
- Excel desktop: VBA macros (also record a macro to start).
- Excel on the web / Microsoft 365: Office Scripts (TypeScript), with Power Automate for schedules.
- Google Sheets: Apps Script (JavaScript), with time-driven triggers.
- No code: Power Query refresh, or an automation tool.

## Writing the script
1. Describe the task as steps a person would do.
2. Code with comments, named ranges or tables instead of fixed cell addresses, and a clear message at the end.
3. Handle empty data and errors; don't loop cell by cell on big ranges (read and write arrays).
4. Explain how to install it (where to paste, how to run, permissions to accept) and how to undo.

## Safety
Work on a copy first; macros from unknown sources can be dangerous; save Excel files with macros as .xlsm; don't store passwords in scripts.
