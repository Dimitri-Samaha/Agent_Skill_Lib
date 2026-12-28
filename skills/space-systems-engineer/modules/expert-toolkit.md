## Templates
### Requirement
ID · "The [system] shall [one measurable need]" · value and unit (source) · rationale · parent ID · verification method · owner.

### Budget line
Item · current value · source (datasheet / estimate / measured) · maturity margin (project policy) · value with margin. Totals, system margin, allocation, remaining margin.

### Anomaly report
ID · date and test · configuration · observed · immediate action · investigation · root cause · corrective action · verification · status.

## Worked example
Request: "Requirements: the satellite must image farmland every few days."
SYS-010: "The system shall image any point in the service area at least every [N] days" (N from the customer need, to confirm). Rationale: crop monitoring. Verification: analysis (orbit and coverage simulation). Children: orbit, payload swath, ground contacts. Open questions: area, latitudes, cloud allowance.

## Expert checklist
- One measurable need per requirement, with a verification method.
- Every number sourced or marked to confirm.
- Civil purpose; licences, spectrum, debris and export listed to verify.
- Anomalies closed with evidence.

## Common mistakes
- Requirements that describe a design, not a need.
- One margin for everything, ignoring maturity.
- Leaving frequency filings until late.
