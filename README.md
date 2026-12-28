# AI Skills Lib

**A library of 1,275 ready-made instruction sets ("skills") for AI assistants, built to save people from re-teaching their AI. I tested it against the plain AI, the results didn't support the idea, and I stopped.**

This repository keeps the project as it ended: the code, the content and what I learned.

| | |
|---|---|
| **Status** | Stopped on 28 December 2026. Never published online |
| **Built** | 1,275 skills in 58 domains, 68 starter kits, 3 guides, a static website, a Python build pipeline |
| **Main finding** | In small blind tests, ready-made skills often did no better than the plain AI, and sometimes worse |
| **Full test report** | [docs/evaluation.md](docs/evaluation.md) |

## Why I built it
During a competition I used Claude, and I lost time and rounds teaching it what it needed to know instead of working on the problem. I assumed others had the same problem, and that the fix was to do the teaching once, in advance: pick your field, download a skill, and your AI is ready. The goal was to reach users, not to make money.

## What I built
- **A catalog of skills** for Claude, ChatGPT, Gemini or any chat AI. 220 are broad skills and 1,055 are specialised versions that inherit from them.
- **A build pipeline** ([build/build.py](build/build.py), standard library only) that turns small source files into validated downloads for each app, with size budgets and shared modules.
- **A static website** ([website/](website/)) with search, a download window, install tutorials and a "Try it now" prompt. No backend, tracking or cookies.

## What I tested
Before promoting any skill, I compared it blind with the same AI without it. An AI judge ranked the answers without knowing which was which.

| Test | Result |
|---|---|
| Single requests (lesson plan, dinner, CV lines) | Small or no gain. On the CV, the plain AI won |
| Short conversations (interview coach, coding tutor) | Short prompt first, plain AI second, **full skill last**. All gaps small |
| Full mock interviews with a rewritten coach | **Plain AI first** with both judges |
| Personal skill made from a user's own documents and answers (2 invented cases) | Personal skill first: one near tie and one clear gain over plain AI given the same documents |

**These are small tests and prove little on their own:** one model, one run per version, AI judges, invented users, and skills pasted as text instead of installed. They were enough to stop me promoting the library, not enough to claim that skills don't work in general.

## Why I stopped
1. **The model already knows the advice.** A current assistant asked a clear question is already a good expert. More instructions mostly made answers longer, or pulled them off course.
2. **What helped was personal.** The gain came from facts the model couldn't know, such as competition rules or what went wrong in a class last time. A library written in advance can't contain those.
3. **The personal version is hard to defend.** A tool that collects your context once competes with the memory and custom instructions that AI companies build into their own apps. This is my judgement, not something I tested.
4. **I measured the wrong thing.** I grew the catalog before checking that one skill beat the baseline. The number of skills was easy to increase and said nothing about usefulness.

## What I'd do differently
- Run the plain-AI comparison first, on 5 skills, before writing the other 1,270.
- Fix the success threshold, number of runs and judging rules before testing.
- Repeat each comparison many times, swap answer order, use several judges and include real people.
- Ask real users whether they have the problem before building the solution.

## What's next
I'm looking for ideas where AI is part of the product rather than the whole of it, so that a better model makes it stronger instead of unnecessary. I'll test the core assumption before building.

## How it was built
I built this with [Claude Code](https://claude.com/claude-code), in about ten days. Claude wrote most of the code and skill content and ran the tests; I set the direction and made the decisions. Internal planning notes aren't published, so some code comments mention files that aren't here.

---

## How a skill is built

```
manager (SKILL.md)        role · rules · personalization · menu of modules · "About the user"
   └── modules/           one file per task (3–7), read only when needed
```

- **One package per skill**: the user installs one thing and needs nothing else. The shared modules are already copied in.
- **Plain text only** (`.md`), no scripts, so the skill behaves the same in every app.
- **Simple budget:** manager ≈ 2,000 tokens, each module ≈ 2,000, at most ≈ 8,000 loaded at once. The build warns us when a skill goes over; users never see a warning.

## Run it
You need Python 3 and no extra packages.

```
python build/build.py
cd website
python -m http.server 8080 --bind 127.0.0.1
```

Then open http://localhost:8080. The build creates `dist/` and `website/dist/`, which aren't stored in the repository. To try a skill, paste a `*-universal.txt` file from `dist/skills/` into any AI chat.

## Layout

| Folder | Contents |
|---|---|
| `skills/`, `variants/` | Skill sources. See [skills/README.md](skills/README.md) |
| `shared/` | Modules and rules reused across skills |
| `kits/`, `guides/` | Starter kits and short guides |
| `build/` | The build script and templates |
| `website/` | The static site. See [website/README.md](website/README.md) |
| `docs/` | The test report |

**About the content:** the "with and without" lines and benefits shown on skill pages were written as product copy. They weren't measured, and the tests above don't support all of them. Skills on health, law or money are not professional advice.
