# Skills: how to add or change one

## Layout
```
skills/
  CATALOG.md              GENERATED list of every skill, by domain (rebuilt by the build; don't edit)
  domains.json            the domains (categories) shown on the website, in display order
  <skill-id>/
    skill.json            everything about the skill (see below)
    manager.md            OPTIONAL: a hand-written manager. Without it, the build generates the manager from skill.json
    modules/<id>.md       the skill's own modules (no heading: the build adds "# Module: <id> (<title>)")
    tests.md              OPTIONAL: test requests (newer skills keep them in skill.json "tests")
shared/
  modules/<id>.md         modules several skills use (email-writing, debugging, data-analysis…)
  modules/index.json      title and menu line of each shared module, so skills only need { "id": "...", "source": "shared" }
  partials/               text inserted in every manager (core rules, personalization)
build/
  build.py, config.json (limits, icons, editions), templates/
```

## skill.json fields
| Field | Shown where | Notes |
|---|---|---|
| `id` | file names | = folder name; lowercase-with-hyphens, max 64, no "claude"/"anthropic" |
| `name`, `summary`, `description` | website | plain language |
| `domain`, `icon` | website | domain from `domains.json`; icon from the list in `build/config.json` |
| `madeFor` | website "Made for you" | 2–5 short items, max 60 characters each |
| `examples` | website "Things you can ask" | 4–8 requests a user could type |
| `tags` | website search | optional, max 12 (tools, specialities) |
| `notice` | website, at the very end of the skill page, calm tone | only for sensitive skills (health, legal, money, psychology…) |
| `trigger` | inside the skill (frontmatter `description`) | what the AI reads to decide when to use the skill; max 1,024 characters |
| `role`, `limitsTitle`, `limits`, `whatToKnow`, `answerStyle` | inside the skill | used to generate the manager when there is no `manager.md` |
| `modules` | inside the skill | 3–7; local ones need `title` and `use` (menu line); shared ones just `id` + `"source": "shared"` |
| `tests` | not published | requests for the owner to try before publishing |
| `compare` | website "Without vs with" | `{ "without": "...", "with": "..." }`, max 130 characters each: the proof the skill is worth it |
| `benefits` | website "Why use this skill" | Full: 3-4 lines, max 110 characters, why it beats the AI alone |
| `commands` | inside the Full skill + website "Shortcuts" | Full: 5-8 `{ "say", "does" }` quick commands |

**Full edition:** a skill gets its Full version when it has `benefits`, `commands` and a local module `expert-toolkit` marked `"editions": ["full"]` (templates, a worked example, the expert checklist, common mistakes). The build also adds the domain's shared `playbook-<domain>` module and the Quick commands, Menu, First-time setup and Expert quality sections to the Full manager. Modules marked `"editions": ["full"]` never appear in Simple. Until a skill has its Full content, the build lists it as "FULL EDITION NOT YET WRITTEN" and only Simple is published.

## Add a skill
1. Copy a similar skill folder (for example `skills/data-analyst`) and rename it.
2. Edit `skill.json`.
3. Write 1–3 local modules in `modules/`, reuse shared ones (see `shared/modules/index.json`).
4. Text only for the Full edition goes between `<!-- full-only -->` and `<!-- /full-only -->` (removed from Simple).
5. Run `python build/build.py`. Fix any ERROR; WARNING means over the Simple size budget.
6. Try the `tests` requests in Claude, ChatGPT and Gemini before publishing.

Never copy an existing skill from elsewhere: take the idea and write our own (see DECISIONS.md).

## Kits and guides (outside the skills folder)
- `kits/general.json` and `kits/domains.json`: starter kits. Each kit has `rules` (short standing instructions, max 1,500 characters when rendered) and optional `templates`. The build writes a zip and a loose rules text for each, and lists them in the catalog.
- `guides/guides.json` + `guides/<id>.md`: read-only guides in a small markdown subset (`##` headings, paragraphs, `-` and `1.` lists, `>` calm tips, `**bold**`, `` `code` ``). The build turns them into structured blocks for the website.
- Shared module `reading-images` is attached to skills where photos, scans or screenshots matter.
