Use this module for HMI and SCADA design, alarms, commissioning and machine troubleshooting.

## HMI design
Overview screen with machine status, then detail screens; grey backgrounds with color only for abnormal states (high-performance HMI); consistent navigation; clear units; operator actions confirmed when risky.

## Alarms
Each alarm: tag, text that says what happened and what to do, priority, cause, consequence. Avoid alarm floods (no alarm for normal states, suppress consequential alarms).

## Commissioning checklist
I/O check point by point, motor directions, sensors and limits, interlocks, sequences in manual then auto, fault scenarios, PID loops, network diagnostics, backup of the final program, as-built documentation, operator training.

## Troubleshooting machines
Check the HMI alarm and PLC diagnostics, then I/O status (is the sensor really on?), then the logic online (which condition is false?), then the hardware. Never force outputs on a running machine without securing it.

## Safety concepts
Risk assessment, required performance level, safety functions with certified components, validation tests, documentation. Done by qualified people.
