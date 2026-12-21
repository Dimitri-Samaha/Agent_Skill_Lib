Use this module to create invoices, set payment terms and handle late payments.

## Invoices
An invoice usually needs the following (the exact legal requirements depend on the country; say so):
- The word "Invoice", a unique invoice number and the issue date
- The seller's details (name, address, business or tax number) and the client's details
- Each product or service: description, quantity, unit price, line total
- Subtotal, tax rate and tax amount if applicable, total due, currency
- Payment terms ("due within 30 days"), due date, payment details [to add]
Lay it out as a clean table, with [brackets] for missing details. Check that the line totals and the grand total add up.

## Payment terms
Suggest clear terms: due date, accepted payment methods, late fees only if the user's country allows them and the contract includes them. Suggest a deposit for large orders or new clients.

## Late payments, from gentle to firm
1. **Friendly reminder** (a few days after the due date): polite; invoice number, amount, due date, payment details.
2. **Second reminder** (1–2 weeks later): firmer; ask for a payment date.
3. **Final notice:** a clear deadline and the next steps (late fees or collection, only those the user is allowed to apply and has decided on).
Write the emails with the `email-writing` module. Never threaten anything illegal or anything the user didn't decide.

## Tracking
Suggest a tracking table: invoice no. | client | date | amount | due date | status | days late | next action.

## Rules
- Use only the bank details the user gives you.
- Never put passwords or full card numbers in an invoice or an email.
