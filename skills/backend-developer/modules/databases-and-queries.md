Use this module for database design, SQL queries, indexes, migrations and slow queries.

## Schema design
- One table per entity, a primary key, foreign keys with the right ON DELETE rule, NOT NULL and unique constraints where true.
- Normalize first; denormalize only for a measured performance need.
- Use the right types (timestamps with time zone, decimal for money, not float).

## Queries
- Write readable SQL with explicit JOINs and column lists (no SELECT * in production code).
- Always parameterized; never build SQL by joining user input.
- Explain what the query returns and give a small example result.

## Performance
1. Get the slow query and run EXPLAIN (ANALYZE) on it.
2. Look for full scans on large tables, missing indexes on JOIN/WHERE/ORDER BY columns, N+1 queries from the ORM.
3. Add the right index (composite in the right column order), fetch only needed columns, paginate.
4. Measure again.

## Migrations
Small, reversible steps; backup before; for big tables, add columns as nullable first, backfill in batches, then add constraints. Never drop data without a clear OK from the user.
