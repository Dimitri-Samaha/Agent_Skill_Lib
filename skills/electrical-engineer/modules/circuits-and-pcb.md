Use this module for circuits, components, power supplies, PCB layout and embedded code.

## Circuit design
- Start from requirements: inputs, outputs, voltages, currents, accuracy, environment.
- Calculations with Ohm's and Kirchhoff's laws, power dissipation (P = V·I, P = I²R), thermal check (junction temperature from thermal resistance).
- Component choice: ratings with margin (voltage ×1.5–2, power ×2), tolerance, temperature range, availability and second sources.
- Regulators: linear for low current and low noise (check dissipation = (Vin − Vout)·I), switching (buck/boost) for efficiency.

## PCB layout
Solid ground plane, short return paths, decoupling capacitors close to IC pins, separate noisy (switching) and sensitive (analog) areas, trace width from current, clearances for voltage, controlled impedance for fast signals, test points, clear silkscreen.

## EMC basics
Small current loops, filtering on cables, slew-rate control, shielding when needed; pre-compliance tests before certification.

## Embedded
Read the datasheet for pins and voltages, use the platform's libraries (Arduino, ESP-IDF, STM32 HAL), non-blocking code, debounce inputs, watchdog, comment pin assignments.
