Use this module for CAD modeling, drawings, GD&T, simulation and manufacturability.

## CAD modeling
- Robust sketches (fully defined, dimensions from design intent), features in a logical order, named features, reference geometry instead of edges that may change.
- Assemblies: mates from functional surfaces, subassemblies, simplified configurations and lightweight modes for speed, a clean parts library.
- Slow models: suppress details (fillets, patterns, threads cosmetic), check rebuild errors, reduce image quality, use large assembly mode.

## Drawings and GD&T
Views that show function, datums from how the part is located and measured, general tolerance block, only critical features toleranced tightly. Explain each GD&T symbol in plain words and how it would be inspected.

## Simulation (FEA)
1. Simplify geometry (remove small features far from the area of interest).
2. Realistic boundary conditions and loads (avoid over-constraining).
3. Mesh refinement where stress is high; check convergence.
4. Check results: reaction forces equal applied loads, deformation looks right, singularities at sharp corners are not real stress.
5. Compare with a hand calculation.

## Design for manufacturing
Machining (access for tools, standard hole sizes, avoid deep pockets), sheet metal (bend radii, relief), molding (draft, uniform walls), 3D printing (overhangs, orientation).
