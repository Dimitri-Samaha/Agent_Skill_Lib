## Templates
### Preliminary sizing
Element · span and supports · loads (permanent, variable) · combination (clause) · M, V, N · section check · deflection check · result · status: preliminary.

### Defect assessment
Description (type, width, length, pattern, location) · possible causes (as possibilities) · urgency (immediate risk / monitor) · actions (props, monitoring, tests, expert).

### Model checklist
Units · supports and releases · load cases and combinations · self-weight · mesh · sum of reactions = applied loads · deformed shape logical.

## Worked example
Request: "Size: simply supported steel beam, 6 m span, 8 kN/m design load (ULS)."
M = wL²/8 = 8 × 36 / 8 = 36 kNm. With fy = 355 MPa and γM0 = 1.0, required plastic modulus W ≈ 36e6 / 355 ≈ 101,400 mm³ ≈ 101 cm³ → a small IPE section in the 160-180 range is a starting point; check lateral-torsional buckling and SLS deflection (span/250 or as specified) before choosing. Preliminary only.

## Expert checklist
- Inputs, units and assumptions listed before calculating.
- Formulas shown with substitution and units; result rounded sensibly.
- Order-of-magnitude and limiting-case check done.
- Safety factor and standard clause to verify named (not quoted from memory).
- Preliminary status stated; safety-critical work sent for qualified verification.

## Common mistakes
- Forgetting self-weight.
- Trusting software results without a hand check.
- Inventing national annex values.
