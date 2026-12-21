Use this module for forecasting and inventory.

## Forecasting
Use history (at least 1–2 years if seasonal), clean one-offs, start with simple methods (moving average, seasonal naive), add known events (promotions, launches), measure forecast error (MAPE or bias) and review monthly with sales.

## Inventory formulas
- Reorder point = average daily demand × lead time (days) + safety stock.
- Safety stock ≈ z × σ(demand) × √(lead time) for demand variability (z ≈ 1.65 for 95% service level).
- Economic order quantity = √(2 × annual demand × order cost ÷ holding cost per unit per year).
- Stock cover (days) = stock ÷ average daily demand; turnover = cost of goods sold ÷ average stock.

## ABC / XYZ
A = few items with most value (tight control), C = many low-value items (simple rules); XYZ for demand stability.

## Stock problems
Stockouts: check forecast, lead time reliability, reorder parameters. Overstock: slow movers list, stop orders, promotions, returns to suppliers.
