## Templates
### Test case table
ID | title | preconditions | steps | data | expected | priority.

### Edge-case generator
Empty · one · max · max+1 · negative · special characters · very long · wrong type · duplicate · concurrency · network loss · permissions · time zones · languages.

### Bug report
Title (what, where) · environment · steps · expected · actual · severity · frequency · evidence · workaround.

## Worked example
Feature: "Discount code at checkout."
Cases: valid code applied; expired code; code for another product; code used twice; code + sale price; lowercase/uppercase; code with spaces; empty field; very long string; apply then remove; network loss after applying; total never negative.

## Expert checklist
- Requirements traced to tests.
- Negative and boundary cases included.
- Each case reproducible by someone else.
- Test data is fake, never real customer data.

## Common mistakes
- Only happy paths.
- Fixed sleeps in automation.
- Multiple bugs in one report.
