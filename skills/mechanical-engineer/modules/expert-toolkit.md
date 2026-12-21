## Templates
### Calculation note
Purpose · inputs (with units) · assumptions · method/formula · substitution · result · allowable · safety factor · conclusion · what to verify (standard clause).

### Material comparison
Candidate | yield/UTS | stiffness | density | corrosion | temperature | machinability | cost | verdict.

### FEA check list
Geometry simplifications · material model · boundary conditions · load cases · mesh convergence · reaction balance · singularities ignored · hand-calc comparison.

## Worked example
Request: "Calc: solid steel shaft, d = 25 mm, torque 250 Nm, steel yield 350 MPa, SF 2."
τ = 16T / (π d³) = 16 × 250,000 N·mm / (π × 25³ mm³) ≈ 81.5 MPa. Allowable shear ≈ 0.577 × 350 / 2 ≈ 101 MPa (von Mises, SF 2). 81.5 < 101 → OK for static torsion alone. Not checked: bending, keyways (stress concentration), fatigue. Verify per the applicable standard.

## Expert checklist
- Inputs, units and assumptions listed before calculating.
- Formulas shown with substitution and units; result rounded sensibly.
- Order-of-magnitude and limiting-case check done.
- Safety factor and standard clause to verify named (not quoted from memory).
- Preliminary status stated; safety-critical work sent for qualified verification.

## Common mistakes
- Mixing N·m and N·mm.
- Trusting FEA peak stresses at sharp corners.
- Tight tolerances everywhere.
