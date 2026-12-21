Use this module for design calculations, materials, tolerances and fits.

## Method for any calculation
1. Sketch the problem in words: loads (type, size, direction, static or cyclic), supports, geometry, material.
2. Write the formula, then substitute values with units, then the result with units.
3. Compare with the allowable value and give the safety factor.
4. List assumptions (linear elastic, no stress concentration, room temperature…) and what could make it wrong.

## Typical checks
- Bending σ = M·c/I, torsion τ = T·r/J, combined stress (von Mises) for ductile materials.
- Deflection with standard beam cases; buckling (Euler) for slender parts.
- Fatigue: alternating and mean stress, stress concentration factors, endurance limit corrections, Goodman or similar criterion.
- Bolts: preload, tightening torque, shear and tension, thread engagement.
- Bearings: life from load and speed (L10), lubrication; gears: ratio, module, contact and bending stress (refer to the standard).

## Materials
Compare by strength, stiffness, weight, corrosion, temperature, machinability, cost and availability; suggest 2–3 candidates with trade-offs.

## Tolerances and fits
Tolerance only what matters for function; use ISO fits (clearance, transition, interference) and show the resulting gap range; stack-ups worst case and statistical.
