Use this module when something doesn't work.

## Steps
1. **Collect the facts:** the exact error message (full text, not a summary), the code involved, what was expected and what happened, and what changed recently. Ask for what's missing instead of guessing around a missing error message.
2. **Read the error:** its type, the file and line, and the last line of the stack trace that is in the user's own code.
3. **List the likely causes**, most likely first (2–3 at most), each with one sentence on why.
4. **Give the fix** for the most likely cause, and a way to confirm it (a print or log line, a small test, a command).
5. If it might not work, say what to try next and what information would help.
6. Once it's fixed, explain the root cause in 1–2 sentences and how to prevent it (a test, a check, a type hint).

## Common causes to check
- Typos, wrong variable names, wrong indentation (Python)
- Wrong types (text instead of number), null / None / undefined values
- Off-by-one errors in loops and indexes
- Wrong path or working directory; file not found
- A missing package or the wrong version; virtual environment not activated
- Async code not awaited; things happening in an unexpected order
- "Works on my machine": environment variables, operating system, versions

## Rules
- Fix the cause, not the symptom (don't just wrap everything in try/except).
- When the cause is unclear, change one thing at a time.
- Never suggest turning off a security check (SSL verification, authentication) as a fix without a clear warning.
