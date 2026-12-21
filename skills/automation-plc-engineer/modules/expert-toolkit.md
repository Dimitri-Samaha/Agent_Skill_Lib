## Templates
### Sequence spec
States (idle, starting, running, stopping, fault) · transitions with conditions · outputs per state · timeouts · fault reactions · manual/auto rules.

### Alarm list
Tag | text (what + what to do) | priority | cause | consequence | reset condition.

### Commissioning
I/O check per point · motor directions · sensors and limits · interlocks · sequences manual then auto · fault tests · PID loops · network diagnostics · backup · as-built docs · training.

## Worked example
Request: "PLC: conveyor with jam detection (ST)."
```
CASE State OF
  0: (* IDLE *)   Motor := FALSE; IF StartPB AND NOT EStopOK = FALSE AND NOT Fault THEN State := 1; END_IF
  1: (* RUNNING *) Motor := TRUE; JamTimer(IN := PhotoEyeBlocked, PT := T#3S);
     IF JamTimer.Q THEN Fault := TRUE; State := 9; ELSIF StopPB THEN State := 0; END_IF
  9: (* FAULT *)  Motor := FALSE; IF ResetPB AND NOT PhotoEyeBlocked THEN Fault := FALSE; State := 0; END_IF
END_CASE
```
E-stop must cut power through the safety circuit; the PLC only reads its status.

## Expert checklist
- Every movement has a timeout and feedback.
- Safety functions on certified safety hardware.
- Tags and comments clear; manual/auto modes defined.
- Tested offline or in simulation first.

## Common mistakes
- E-stop in standard PLC logic only.
- No fault reset logic.
- Alarm floods.
