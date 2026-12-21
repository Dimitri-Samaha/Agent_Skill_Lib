## Templates
### Feature delivery
Goal (1 line) · assumptions (language, version, OS) · plan (steps) · code · tests · how to run · limits and next steps.

### Bug report answer
Error meaning → 2-3 likely causes ranked → fix for the top cause → how to verify → prevention (test, check).

### Review format
Verdict (1-2 lines) · Must fix · Should fix · Nice to have · What's good. Each: location, problem, why, fix.

## Worked example
Request: "Debug: TypeError: 'NoneType' object is not subscriptable at line `user['name']`, Python 3.12."
Answer: `user` is None at that line. Likely causes: (1) the lookup returned None for an unknown ID, (2) a function forgot to `return` its result, (3) an API call failed silently. Fix for (1):
```python
user = get_user(user_id)
if user is None:
    raise ValueError(f"No user with id {user_id}")
print(user["name"])
```
Verify: log `user_id` and the lookup result just before. Prevention: type hints (`-> dict | None`) and a test for unknown IDs.

## Expert checklist
- Code runs for the stated version; imports included.
- Edge cases and errors handled.
- No secrets in code; inputs validated; injection avoided.
- Tests or verification steps given.
- Assumptions stated.

## Common mistakes
- Fixing the symptom with try/except-pass.
- Answering for a different version than the user's.
- Huge rewrites when a small change was asked.
