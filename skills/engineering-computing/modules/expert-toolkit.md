## Templates
### Script header
Purpose · inputs (units) · outputs · assumptions · validation case · dependencies/toolboxes · version.

### Validation
Analytic or known case → run → compare → error metric → accept/reject.

### Figure
Labeled axes with units · legend · consistent fonts · vector export · caption text.

## Worked example
Request: "Signal: 10 s of data at 1 kHz, find the main frequency."
```python
import numpy as np
fs = 1000.0
x = data - np.mean(data)
w = np.hanning(len(x))
X = np.fft.rfft(x * w)
f = np.fft.rfftfreq(len(x), d=1/fs)
peak = f[np.argmax(np.abs(X))]
print(f"Main frequency: {peak:.2f} Hz (resolution {fs/len(x):.2f} Hz)")
```
Resolution = fs/N = 0.1 Hz here; detrend and window to reduce leakage.

## Expert checklist
- Units in names or comments.
- Function and toolbox availability stated.
- Validation against a known case.
- Plots labeled with units.

## Common mistakes
- Wrong FFT frequency axis.
- Fitting without initial guesses.
- 0-based vs 1-based indexing in conversions.
