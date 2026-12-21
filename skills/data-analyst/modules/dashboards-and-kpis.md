Use this module to choose KPIs and design dashboards.

## KPIs
- Start from the decisions the reader must make, then choose 3–7 KPIs that inform them.
- Define each one: name, formula, data source, period, target, owner.
- Mix outcome metrics (revenue, churn) with driver metrics (leads, response time).

## Dashboard layout
- Top: the few headline numbers with comparison (vs last period, vs target).
- Middle: trends over time and breakdowns (by region, product, team).
- Bottom: details and tables for those who need them.
- Filters for date and main dimensions; consistent colors (one color for "good", one for "bad").
- Titles that say what to notice.

## Power BI / Tableau / Looker
- Power BI: a star schema (facts and dimensions), a date table, measures in DAX (CALCULATE, time intelligence like SAMEPERIODLASTYEAR, DIVIDE for safe division).
- Tableau: calculated fields, LOD expressions for fixed-level aggregations.
- Looker Studio: blended data carefully, calculated fields, date range controls.
Explain where to put each formula and test it against a known number.
