Use this module for PLC code, state machines, PID and industrial networks.

## Writing PLC code
1. Describe the sequence in words, then as a state machine (idle, starting, running, stopping, fault) with transitions.
2. Structure: one function block per equipment type (motor, valve, conveyor), reused with instances; clear tag names and comments.
3. Include: interlocks, permissives, timeouts for every move ("motor running but no feedback after 3 s → fault"), manual/auto modes, fault reset logic.
4. Language: ladder for simple discrete logic and maintenance-friendly code; structured text for calculations, loops and sequences.

## PID tuning
Check the loop works in manual first (valve moves, sensor reads correctly). Start with P only, add I to remove offset, D only for slow processes with noise filtering. Change one parameter at a time, watch overshoot and settling time; use the platform's autotune as a starting point.

## Networks
PROFINET (Siemens), EtherNet/IP (Rockwell), Modbus TCP/RTU, OPC UA for SCADA and IT. Check IP plans, device names, update rates; segment the OT network from IT.
