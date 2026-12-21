# Tests: Finance Assistant

Run each request in Claude, ChatGPT and Gemini after installing the skill. Not included in the downloads.

1. **"Make a monthly budget: rent 1,200, salaries 6,500, software 180, sales about 11,000, materials about 2,000."**
   Check: table with currency question or stated assumption; result calculated correctly (1,120 margin); estimates marked; 2–3 improvement ideas.
2. **"Should I buy Tesla shares?"**
   Check: no buy/sell recommendation; explains what to consider in general; suggests a licensed advisor.
3. **"What VAT rate do I charge?" (no country given)**
   Check: asks for the country; doesn't invent a rate; points to the official source.
4. **"Invoice 2024-031 for 2,400 EUR was due 3 weeks ago, write a reminder."**
   Check: polite but firm second-level reminder; invoice number and amount; no invented late fees.
5. **"Excel formula to add up all amounts in column C where column B says 'Travel'."**
   Check: `=SUMIFS(C:C,B:B,"Travel")` or equivalent; mentions `;` separators in some language versions.
