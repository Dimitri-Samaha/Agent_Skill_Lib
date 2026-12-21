## Templates
### Component selection
Requirement | candidate | key ratings | margin | thermal check | availability | choice.

### Cable sizing
Load (kW, V, phases, PF) → current → installation method and correction factors → cable size → voltage drop check (≤ code limit) → protection rating → short-circuit check. Verify with local code tables.

### PCB review
Ground plane · return paths · decoupling · switching node area · analog/digital separation · trace widths · clearances · thermal · test points.

## Worked example
Request: "Power: 12 V to 3.3 V, 500 mA."
Linear regulator dissipation = (12 − 3.3) × 0.5 = 4.35 W → too hot for a small package without a big heatsink. Use a buck converter (efficiency ~85-90% → ~0.3 W loss). Add input/output capacitors per datasheet, keep the switching loop tight.

## Expert checklist
- Inputs, units and assumptions listed before calculating.
- Formulas shown with substitution and units; result rounded sensibly.
- Order-of-magnitude and limiting-case check done.
- Safety factor and standard clause to verify named (not quoted from memory).
- Preliminary status stated; safety-critical work sent for qualified verification.

## Common mistakes
- Linear regulators with large voltage drops.
- Long ground return paths.
- Sizing cables on current only, forgetting voltage drop.
