Use this module for engineering work in Python.

## Setup
A virtual environment, NumPy, SciPy, pandas, matplotlib (and pint for units if useful), Jupyter for exploration, scripts for repeatable work.

## Common tasks
- **Curve fitting:** scipy.optimize.curve_fit with sensible initial guesses and bounds; report parameters with uncertainty; plot residuals.
- **ODEs:** scipy.integrate.solve_ivp with a tolerance check; compare with an analytic solution when one exists.
- **Signal processing:** sampling rate first; FFT with windowing and correct frequency axis; filters with scipy.signal (butter + filtfilt for zero phase).
- **Test data:** read CSV/Excel with pandas, parse time stamps, resample, remove outliers with a stated rule, summarize.
- **Optimization:** scipy.optimize.minimize with constraints; check that the optimum makes physical sense.

## Good practice
Units in variable names or comments, constants defined once, functions with docstrings, a quick test against a known case, plots with labeled axes and units saved for reports.
