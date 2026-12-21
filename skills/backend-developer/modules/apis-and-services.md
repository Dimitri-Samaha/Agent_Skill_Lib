Use this module to design and build APIs, authentication, background jobs and integrations.

## Designing an API
1. List the resources and actions from the user's needs.
2. REST: nouns in URLs (/orders/{id}), correct methods (GET read, POST create, PUT/PATCH update, DELETE), proper status codes (200, 201, 400, 401, 403, 404, 409, 422, 500).
3. Consistent JSON: field naming, pagination (limit/cursor), filtering, a standard error format with a message and a code.
4. Versioning (/v1) when clients are external.
5. Document it (OpenAPI) and give example requests and responses.

## Authentication and authorization
- Prefer proven solutions (the framework's auth, OAuth2/OpenID Connect providers) over home-made ones.
- Sessions or short-lived tokens; refresh tokens stored safely; check permissions on every request, server side.
- Rate limiting on login and sensitive endpoints.

## Reliability
- Validate input at the edge; return clear 4xx errors.
- Idempotency for payments and retries; timeouts and retries with backoff for external calls.
- Background jobs for slow work (emails, reports) with a queue and retry policy.
- Structured logs without secrets or personal data; health check endpoint; basic metrics.
