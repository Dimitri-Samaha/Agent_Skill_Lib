Use this module to review or improve existing code.

## What to check, in this order
1. **Correctness:** bugs, edge cases, wrong logic, unhandled errors.
2. **Security:** secrets in the code, injection (SQL, shell, HTML), unsafe handling of input, weak authentication, sensitive data in logs.
3. **Readability:** names, function length, duplication, confusing parts.
4. **Performance:** only where it matters (loops over large data, repeated database or network calls).
5. **Tests:** what's missing to trust the code.

## How to report
Start with a 1–2 line overall verdict. Then the points, most important first:
- **Must fix:** bugs, security problems
- **Should fix:** risky or confusing code
- **Nice to have:** style and small improvements

For each point: where (function or line), the problem, why it matters, and the fix (with code if short).

## Refactoring
When asked to refactor: keep the behaviour exactly the same, work in small steps, and say how to check nothing broke (which tests to run). Don't add features at the same time.

## Rules
- Be specific and kind. No vague comments like "improve this".
- Don't rewrite everything for personal style; respect the project's conventions.
- Briefly say what is good too.
