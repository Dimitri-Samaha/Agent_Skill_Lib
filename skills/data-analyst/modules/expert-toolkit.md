## Templates
### KPI definition
Name | why it matters | formula | data source | grain and period | target | owner | caveats.

### Analysis summary
Question → answer in 1-2 sentences → key numbers (table) → 2-3 insights → recommendation → limits and data quality notes.

### Dashboard spec
Audience · decisions supported · page 1 headline KPIs with comparisons · page 2 trends and breakdowns · filters · refresh frequency · definitions page.

## Worked example
Request: "SQL: monthly revenue by category with YoY growth, PostgreSQL, tables orders(id, order_date, amount, category)."
```sql
WITH monthly AS (
  SELECT date_trunc('month', order_date) AS month, category, SUM(amount) AS revenue
  FROM orders GROUP BY 1, 2)
SELECT month, category, revenue,
  LAG(revenue, 12) OVER (PARTITION BY category ORDER BY month) AS revenue_last_year,
  ROUND(100.0 * (revenue / NULLIF(LAG(revenue, 12) OVER (PARTITION BY category ORDER BY month), 0) - 1), 1) AS yoy_pct
FROM monthly ORDER BY month, category;
```
Note: LAG(12) assumes every month exists for each category; missing months shift the comparison. Use a calendar join if months can be empty.

## Expert checklist
- Dialect and table structure confirmed or stated.
- Row counts checked after joins (no duplication).
- Date ranges half-open; time zones considered.
- Totals reconcile with a known figure.
- Correlation not presented as causation.

## Common mistakes
- AVG of averages instead of weighted averages.
- Filtering in WHERE on a LEFT JOIN's right table (turns it into an inner join).
- Dashboards with 20 charts and no message.
