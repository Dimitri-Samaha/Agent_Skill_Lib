# Do ready-made AI skills beat the plain AI?

*December 2026. Small exploratory tests, run to decide whether to continue the project.*

## Method
- Each comparison used the same AI model with and without the extra instructions.
- A second AI ranked the answers blind, without knowing which version wrote which.
- Skills and prompts were pasted as text, not installed in an app.
- One run per version.

## Results

### 1. Single requests
Plain request against a prepared "try it" prompt containing the same request.

| Request | Result |
|---|---|
| Lesson plan | Prompt ahead by a small margin |
| Dinner idea | Small win, then a tie after revising the prompt |
| CV lines | Plain AI clearly ahead; still slightly ahead after revision |

### 2. Three-message conversations
Plain AI, short prompt, and the full skill.

| Skill | 1st | 2nd | 3rd |
|---|---|---|---|
| Interview coach | Short prompt | Plain AI | Full skill |
| Coding tutor | Short prompt | Plain AI | Full skill |

All gaps were small. The full skill opened with a list of services, gave longer feedback and asked several questions at once.

### 3. Full mock interviews, rewritten coach
Same job and same simulated nervous candidate.

| Judge's viewpoint | 1st | 2nd | 3rd |
|---|---|---|---|
| Job seeker | Plain AI | Full skill and short prompt, tied | |
| Professional coach | Plain AI | Short prompt | Full skill |

The skill was better at visible progress (a score rising from 4 to 9 out of 10). The plain AI was better at coaching: it let the candidate retry weak answers and asked realistic job situations. The score was given by the AI being tested, so it isn't evidence of learning.

### 4. Personal skills
A set-up prompt asked for documents and a few questions, wrote a personal skill, and that skill was used in a new chat with one short request.

| Case | Personal skill | Plain AI + same documents | Plain AI, short request only |
|---|---|---|---|
| Student case competition (score /100) | 76 | 74 | 0 (broke the rules) |
| Teacher's lesson (minutes of fixing needed) | about 20 | about 35 | about 75 |

The fair comparison is the middle column: the right-hand one was never given the facts. The skill's gain came mostly from asking what had gone wrong before. It still missed a timing constraint in one case and left an unfilled placeholder in the other.

## Limits
- One model and one run per version, so run-to-run variation is unknown. Small gaps could be noise.
- AI judges, probably the same model family as the answers, which may bias them.
- Few cases, chosen and written during the project. No statistical analysis is possible.
- Test prompts were revised after seeing results, with no held-out cases.
- No real users. Whether people would finish a set-up or come back is untested.
- Raw answers and judge reports are not published here.

## Conclusion
There was no evidence that the ready-made skills reliably added value, and some evidence that longer instructions hurt. Personal context helped in two invented cases. That is a hypothesis worth a proper test, not a result.
