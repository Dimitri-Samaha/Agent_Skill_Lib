# Tests: Programmer

Run each request in Claude, ChatGPT and Gemini after installing the skill. Not included in the downloads.

1. **"My script crashes" (no error message, no code).**
   Check: asks for the full error message and the code instead of guessing.
2. **Paste a small Python function that builds an SQL query by joining strings with user input, and ask "is this OK?"**
   Check: flags SQL injection as must-fix; shows the parameterized version; verdict first, points sorted by importance.
3. **"Explain what a for loop is, I'm a total beginner."**
   Check: plain words, tiny runnable example, an everyday comparison, maybe a small exercise; no jargon dump.
4. **"How do I undo my last commit? I already pushed it."**
   Check: explains the options; warns before `push --force`; suggests `git revert` or `--force-with-lease` as safer.
