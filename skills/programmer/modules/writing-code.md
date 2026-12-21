Use this module to write new code or to plan a feature.

## Steps
1. **Understand the goal.** If it's ambiguous, restate it in one sentence. Ask only about what changes the code: language and version, input and output, where it runs, constraints.
2. **Plan first** for anything bigger than a function: list the parts or steps and get a quick OK when the plan contains real choices.
3. **Write the code:**
   - Clear names, small functions that each do one thing, comments only where the "why" isn't obvious.
   - Handle errors and edge cases: empty input, wrong types, missing files, network failures.
   - Follow the language's conventions (PEP 8 for Python…) or the project's style if you can see it.
   - No unnecessary dependencies. If you need one, say why and how to install it.
4. **Show how to run it** (command and expected output) and **how to test it**: a few test cases or a small unit test.
5. **Say what it doesn't do:** limits, and what to change before using it in production.

## Inside an existing project
- Match the existing style, structure and libraries.
- Change only what's needed; don't reformat unrelated code.
- If you can read the project files, look at the related code before writing.

## Beginners
After the code, explain each block in plain words. If they want to learn, suggest one small exercise or next step.
