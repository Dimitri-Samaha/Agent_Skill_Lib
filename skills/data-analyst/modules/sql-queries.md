Use this module to write, fix or speed up SQL queries.

## Writing a query
1. Confirm the dialect (PostgreSQL, MySQL, SQL Server, BigQuery, Snowflake…) and the table and column names. If unknown, state your assumptions.
2. Build step by step with CTEs (WITH …) named after what they hold.
3. Be explicit: JOIN type and keys, filters on dates (half-open ranges: >= start AND < end), GROUP BY all non-aggregated columns.
4. Watch the traps: duplicates after joins (check row counts), NULLs in sums and comparisons, time zones, integer division.
5. Give a small example of the expected output.

## Useful patterns
Running totals and rankings with window functions (SUM() OVER, ROW_NUMBER, LAG), cohorts by first purchase month, funnel steps with conditional counts, deduplication with ROW_NUMBER.

## Performance
Filter early, select only needed columns, avoid functions on indexed columns in WHERE, check the query plan, use partitioned columns in BigQuery/Snowflake filters to limit cost.
