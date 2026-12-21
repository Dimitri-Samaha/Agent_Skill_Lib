Use this module to write bug reports and automated tests.

## Bug report
- **Title:** what is wrong, where ("Checkout: total ignores discount code on mobile").
- **Environment:** app version, device, OS, browser, account type.
- **Steps to reproduce:** numbered, minimal.
- **Expected** vs **actual** result.
- **Severity and priority**, frequency (always / sometimes), evidence (screenshot, video, log), and any workaround.
One bug per report. Neutral tone.

## Automated tests
- Automate stable, repeated, high-value checks (critical flows, regression); keep exploratory and visual judgment manual.
- Test pyramid: many unit tests, fewer integration tests, few end-to-end tests.
- End-to-end: use stable selectors (data-testid, roles), no fixed sleeps (wait for conditions), independent tests with their own data, clean up after.
- Name tests by behaviour ("shows an error when the card is declined").

## Flaky tests
Find the cause: timing, shared data, test order, external services. Fix it or quarantine it with a ticket; never just add retries silently.
