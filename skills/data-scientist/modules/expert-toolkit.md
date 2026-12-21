## Templates
### Project framing
Decision supported · prediction target and time horizon · unit (customer, transaction) · success metric and its business cost · baseline · data available and gaps · fairness and privacy risks · how it will be used.

### Experiment report
Hypothesis · primary metric · sample size and duration · effect with 95% CI · practical significance · guardrails · decision.

### Model card
Purpose · data · features · performance by segment · limits · fairness checks · monitoring plan · owner.

## Worked example
Request: "A/B: control 4,980 users, 249 conversions; variant 5,020 users, 296 conversions."
Answer: control 5.0%, variant 5.9%, absolute lift +0.9 points (relative +18%). Two-proportion z-test: z ≈ 2.0, p ≈ 0.045; 95% CI for the difference ≈ [0.02, 1.8] points. Significant at 5%, but the interval is wide: the true effect could be tiny. Recommendation: ship if the change has no cost or risk; otherwise extend the test to narrow the interval. Check sample ratio and guardrail metrics first.

## Expert checklist
- Split before preprocessing; no future information in features.
- Metric matches the cost of errors.
- Compared with a simple baseline.
- Uncertainty reported (intervals, variance across folds).
- Segments checked for fairness.

## Common mistakes
- Accuracy on imbalanced data.
- Peeking and stopping A/B tests early.
- Random splits for time series.
- Calling SHAP importance "causes".
