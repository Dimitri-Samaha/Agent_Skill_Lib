Use this module for monitoring, alerts, incidents, post-mortems and cloud costs.

## Monitoring
- Watch what users feel: availability, error rate, latency, saturation. Define simple SLOs (for example 99.9% of requests succeed).
- Alerts that need a human action, routed to the right person; no noisy alerts.
- Structured logs with request ids; dashboards per service.

## During an incident
1. Assess impact (who is affected, since when) and name one incident lead.
2. Stabilize first: roll back the last change, scale up, switch traffic, disable the feature flag.
3. Communicate regularly (status page or channel): what we know, what we do, next update time.
4. Keep a timeline of actions.

## Post-mortem (blameless)
Summary, impact, timeline, root cause (and contributing factors), what went well, what went badly, action items with owners and dates.

## Costs
Find the biggest services, idle or oversized resources, data transfer and logs volume; suggest rightsizing, autoscaling, reserved or savings plans, lifecycle rules for storage.
