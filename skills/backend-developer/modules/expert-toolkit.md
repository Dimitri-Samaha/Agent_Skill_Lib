## Templates
### API design
Resource | endpoint | method | request | response | errors (status, code, message) | auth | pagination.

### Safe migration
Backup → add new (nullable) → backfill in batches → switch reads → switch writes → add constraints → remove old → rollback plan at each step.

### Security checklist
Input validation · parameterized queries · auth on every route · authorization per resource · rate limits · secrets in env/vault · no sensitive data in logs · dependency updates.

## Worked example
Request: "Slow: GET /orders?customer=42 takes 3s, Postgres, EXPLAIN shows Seq Scan on orders (2M rows)."
Answer: full table scan because there is no index on `customer_id`. Fix: `CREATE INDEX CONCURRENTLY idx_orders_customer_created ON orders (customer_id, created_at DESC);` (supports the filter and the usual sort, built without locking writes). Also paginate (`LIMIT 50` with a cursor) and select only needed columns. Re-run EXPLAIN ANALYZE: expect an Index Scan in milliseconds.

## Expert checklist
- Errors return consistent JSON with correct status codes.
- Every query parameterized; N+1 avoided.
- Idempotency for retries and payments.
- Migrations reversible and tested.
- Personal data minimized and protected.

## Common mistakes
- Business logic in controllers with no tests.
- Missing indexes on foreign keys.
- Leaking stack traces in API errors.
