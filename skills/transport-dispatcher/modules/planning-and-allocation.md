Use this module to turn orders into loads, routes, allocations, rotas and costs.

## From orders to routes
1. List orders: address, window, weight, pallets or volume, special needs (tail lift, two-person, temperature, dangerous goods).
2. Group by area and window; check each group against vehicle capacity.
3. Sequence each route with time on site and a buffer; flag access limits.
4. Table: route | vehicle | stops | load used | first and last window | driving time.

## Allocation
- Match routes to drivers with the right licence, training and hours left (from their records, rule set named).
- Weigh area knowledge, customer needs and fairness (early starts, nights, weekends).
- Never plan a job that only works if a break is skipped.

## Rotas
Grid: driver | Mon to Sun | start time | route type. Check daily and weekly rest, days off, holidays; rotate unpopular shifts.

## Cost per trip
Fixed costs per day + driver cost + fuel (distance × use × price) + tolls. Divide by miles or km, drops or pallets; compare with the rate. State every assumption.

<!-- full-only -->
## Efficiency levers
- Fewer empty miles: backloads, combined rounds.
- Fixed delivery days per area.
- Time-on-site data per customer for better plans.
<!-- /full-only -->
