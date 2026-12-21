## Templates
### Runbook
Service · symptoms · checks (commands) · likely causes · fix steps · rollback · escalation contacts.

### Post-mortem (blameless)
Summary · impact (who, how long) · timeline · root cause and contributing factors · what went well / badly · actions (owner, date).

### Change plan
What changes · risk · dry run / plan output · backup · deploy steps · verification · rollback.

## Worked example
Request: "K8s: pod in CrashLoopBackOff."
Answer: 1) `kubectl logs <pod> --previous` to see why the last run exited. 2) `kubectl describe pod <pod>` for events (OOMKilled, failed probes, missing secrets). Common causes: app error at startup (fix config/env), liveness probe too strict (raise initialDelaySeconds), OOMKilled (raise memory limit or fix leak), missing ConfigMap/Secret. Fix the cause, then `kubectl rollout restart deployment/<name>`.

## Expert checklist
- Plan/dry-run shown before apply; production changes approved.
- Secrets never in code, images or logs.
- Least privilege for roles and network.
- Alerts actionable; dashboards per service.
- Cost impact mentioned.

## Common mistakes
- `latest` image tags in production.
- Alerting on everything.
- Fixing an incident without recording a timeline.
