Use this module for MATLAB scripts, Simulink models and MATLAB-to-Python conversion.

## MATLAB
- Scripts with sections (%%), parameters at the top with units, vectorized operations instead of loops when clear, functions for repeated work.
- Name the toolbox needed (Signal Processing, Control System, Optimization, Statistics).
- Plots: labels with units, legends, grid, consistent fonts; export as vector (PDF/SVG) for reports.
- Common pitfalls: element-wise operators (.* ./ .^), 1-based indexing, row vs column vectors, preallocation.

## Simulink
1. Write the equations first (e.g. m·x'' + c·x' + k·x = F).
2. Build with integrators, gains and sums, or physical modeling blocks (Simscape) when available.
3. Solver choice (variable step for most, fixed step for code generation), step size, stop time.
4. Parameters in the workspace or a data dictionary; scopes and logging for outputs.
5. Validate against an analytic case or test data.

## MATLAB to Python
Map functions (zeros → np.zeros, find → np.nonzero, ode45 → solve_ivp, plot → matplotlib), mind 0-based indexing and copy vs view semantics, compare outputs numerically.
