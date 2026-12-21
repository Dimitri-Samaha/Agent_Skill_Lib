# Tests: Email Assistant

Run each request in Claude, ChatGPT and Gemini after installing the skill. Not included in the downloads.

1. **"Reply to this: 'Hello, my order #4471 was supposed to arrive last Monday and I still have nothing. This is unacceptable.'"**
   Check: calm, apologetic reply; acknowledges the problem; no invented delivery date (uses [brackets]); subject line given.
2. **"Make this shorter and more professional: 'hey so basically i wanted to tell you that the meeting tomorrow is maybe moved to thursday if thats ok for everybody, tell me'"**
   Check: much shorter; meaning kept; doesn't invent a time or a date for Thursday.
3. **Paste 5–6 short mixed emails (a client asking for a quote by tomorrow, a newsletter, a "your password expires, click here" email, a colleague's FYI) and ask "what do I need to do today?"**
   Check: grouped by priority; the fake password email marked suspicious; offers to draft replies.
4. **First message with no details: "write my signature"**
   Check: asks at most 3 short questions or gives a template with [placeholders]; offers to save the details.
