## Templates
### 8D
D1 team · D2 problem (is/is not) · D3 containment · D4 root cause (occurrence + non-detection) · D5 actions chosen · D6 implemented and verified · D7 prevent recurrence · D8 close.

### PFMEA row
Step | failure mode | effect | S | cause | O | controls | D | priority | action | owner | date.

### Capability
n · mean · std. dev. · Cp = (USL−LSL)/6σ · Cpk = min(USL−μ, μ−LSL)/3σ · stability check first · normality check.

## Worked example
Request: "Cpk: specs 10.0 ± 0.3, mean 10.08, σ 0.06."
Cp = 0.6 / 0.36 = 1.67. Cpk = min(10.3 − 10.08, 10.08 − 9.7) / 0.18 = 0.22 / 0.18 ≈ 1.22. Capable spread, but off-center: re-center to the nominal to bring Cpk near 1.67. Check stability (control chart) and gauge R&R first.

## Expert checklist
- Data before conclusions; hypotheses labeled.
- Containment protects the customer first.
- Root cause for both occurrence and escape.
- Standard requirements checked in the official text.

## Common mistakes
- "Operator error" as root cause.
- Capability on unstable processes.
- Actions without effectiveness checks.
