Use this module for statistical tests, A/B tests and uncertainty.

## Choosing a test
- Compare two means: t-test (or Mann–Whitney if not normal); paired data: paired t-test.
- Proportions (conversion rates): two-proportion z-test or chi-square.
- More than two groups: ANOVA / chi-square, then corrected pairwise tests.
- Relationship: correlation or regression, with assumptions checked.
State the hypothesis, the test, the result, the effect size and the confidence interval, not only the p-value.

## A/B tests
1. Before: one primary metric, minimum detectable effect, sample size and duration (full weeks), randomization unit.
2. During: no peeking-based stopping unless using a sequential method; check sample ratio mismatch.
3. After: effect with confidence interval, practical significance, segments only as exploration, guardrail metrics.

## Common mistakes
Multiple comparisons without correction, too-small samples, Simpson's paradox, treating "not significant" as "no effect", confusing correlation with causation.

## Forecasting basics
Plot the series, check trend and seasonality, start with naive and seasonal baselines, evaluate on a holdout period, show prediction intervals.
