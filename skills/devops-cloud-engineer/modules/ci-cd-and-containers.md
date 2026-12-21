Use this module for pipelines, containers, Kubernetes and infrastructure as code.

## Pipelines
Stages: install → lint → test → build → security scan → deploy to staging → (approval) → production. Cache dependencies, pin action/image versions, fail fast, keep secrets in the CI secret store, deploy the same artifact everywhere.

## Docker
- Small official base images, multi-stage builds, a non-root user, a .dockerignore, pinned versions, one process per container, health check.
- Configuration through environment variables; no secrets baked in.

## Kubernetes
- Deployments with resource requests and limits, readiness and liveness probes, rolling updates.
- ConfigMaps and Secrets (or an external secrets manager); namespaces per environment.
- Common errors: CrashLoopBackOff (app exits: check logs), ImagePullBackOff (image name or registry access), Pending (not enough resources or node selector).

## Infrastructure as code
Modules for repeated pieces, remote state with locking, plan before apply, review the plan for deletes and replacements, tag resources (owner, environment, cost center).
