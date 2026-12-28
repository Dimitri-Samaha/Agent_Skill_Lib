# Website

The public website: find a skill, read the install steps, download it for your AI. Also starter kits (rules to paste into your AI) and short guides to read.
Plain HTML, CSS and JavaScript files. No framework, no build step, no backend (DECISIONS.md 6.8).

## Run it on this computer

Double-click `start-local.cmd`, or from this folder:

```
python -m http.server 8080 --bind 127.0.0.1
```

Then open http://localhost:8080. (Opening the .html files directly doesn't work: the browser blocks loading the data file.)
After changing a .js or .css file, press **Ctrl+Shift+R** in the browser: the local server lets Chrome keep old copies.

## Where things are

| What | Where |
|---|---|
| Site name, data location, contact address, AI apps and their ways of using them, edition wording | `js/config.js` (the only place to change them) |
| Loading the catalog (the single data module) | `js/data.js` |
| Header, footer, page titles | `js/layout.js` |
| Home: pitch, search (skills and kits, 48 results at a time), "Browse by field" tiles, kits for everyone, guides | `index.html`, `js/home.js` |
| A field's page: its skills, then its starter kit | `domain.html?id=<domain id>`, `js/domain.js` |
| Kits: browse and search | `kits/index.html`, `js/kits.js` |
| Kit page | `kits/kit.html?id=<kit id>`, `js/kit.js` |
| Learn: the list of guides, and one guide | `learn/index.html`, `learn/guide.html?id=<guide id>`, `js/learn.js`, `js/guide.js` |
| Cards used in every list (skill, kit, guide) | `js/cards.js` |
| The search box (home and kits) | `js/search.js` |
| Skill page | `skill.html?id=<skill id>`, `js/skill.js` |
| "Which AI do you use?" + "How do you use it?" | `js/ai-picker.js`, used by the skill page and the download window |
| Download window (AI, way of using it, edition; one download, then the guide) | `js/download-dialog.js` |
| Install guides, one per way of using each AI | `tutorials/<claude, claude-code, chatgpt, chatgpt-work, codex, gemini, gemini-chrome, gemini-cli, universal>/index.html` |
| Screenshots for the guides | `tutorials/<name>/img/` (see below) |
| About (with every protection), Contact, Privacy | `about.html`, `contact.html`, `privacy.html` |
| Styles (light and dark) | `css/site.css` |

## The data

The site reads `/dist/`, which is `website/dist/`: a copy of the build's `dist/`, written by the build itself (CONTRACT.md 4b). Never edit it by hand. Every page gets skills only through `js/data.js`. To move to a backend later, change only `js/data.js`.

**Which file each page reads (CONTRACT.md 11):**

| File | Size (Dec 2026) | Read by |
|---|---|---|
| `meta.json` | under 1 KB | every page, for the footer date |
| `catalog-index.json` (light: name, summary, made for, tags, parent, kit…) | 0.6 MB (150 KB compressed) | home, field pages, kits, learn, skill and kit pages (lists, search, related skills) |
| `skills/<id>/page.json` (everything about one skill) | a few KB | that skill's page only |
| `catalog.json` (everything, 7 MB) | | **nobody**, unless `catalog-index.json` is missing: then it's the fallback |

Measured locally with 809 skills: the home page used to draw 822 cards from the 7 MB catalog, with 56 ms per keystroke when searching. Now it draws 42 field tiles and 13 cards from the index, and search takes about 20 ms per keystroke.

`mock-dist/` holds 4 fake skills in the same format (with the light files too), made by `python tools/make_mock_dist.py`. It's kept as a test set because it has states the real skills don't have: two skills with only the Simple edition (so Full shows "Not available" and Simple is selected), a Full edition (Teacher) with two ways of using an AI left out on purpose (Gemini CLI, Codex), a notice, one kit (with its loose personalization prompt) and a specialised skill (Maths Teacher, `parent`: Teacher). To test the fallback, rename `mock-dist/catalog-index.json` for a moment: the site then loads `catalog.json`. To try it, set `dataBaseUrl: "/mock-dist/"` in `js/config.js`, and set it back to `"/dist/"` afterwards.

## Kits and guides (CONTRACT.md 6)

- **Kit page, top to bottom (CONTRACT.md 9):** header with the `headline`; top right "Download ↓" and, below it, **See skills** (jumps to the skills listed in `kit.skills`, or the whole catalog for a kit for everyone) → **Your AI alone vs With this kit** (`before` / `after`, quoted) → **Why you need it** (`benefits`) → what changes in your AI's answers (`changes`) → what it is + what's inside (`description`, `includes`) → made for you → **Get it**: first "The fastest way: make it yours in 2 minutes" with a **Copy the prompt** button (`kit.personalize`, the loose prompt file; "See the prompt" shows it), then "Or copy the ready-made rules", then **Download the kit** (everything in one zip) → **Where to paste it** → **Skills that go with it** (cards from `kit.skills`) → the `notice`, if a kit ever has one, last and calm. No edition, no choice of AI, no date.
- **Where kits appear:** the Kits page (for everyone first, then one per field), a Kits section on the home page (the kits for everyone; when searching, every matching kit), and each field's page.
- **Guides** are rendered from `dist/guides/<id>.json`, block by block (`h2`, `h3`, `p`, `ul`, `ol`, `tip`), with the `html` fields the build escaped. An unknown block type shows its plain `text`. Each `h2` gets an anchor from its words, so other pages can link to a part (the kit page links to "Setting it up once…" in Getting started). A `tip` is a calm green note, never a warning. No download button.
- **Search** covers what the index has: a skill's name, summary, field, made for and `tags`; a kit's name, headline, summary, description, field, made for and changes.

## A large catalog (809 skills, 42 fields)

- **Home page:** no skill cards until you search. "Browse by field" shows one compact tile per field (two columns on phones). A search shows the matching skills grouped by field, 48 at a time, with **Show more**.
- **Specialised skills (`parent`, CONTRACT.md 10):** on a field's page each broad skill is a card, with its specialised versions as small links inside it ("Specialised versions"). A specialised skill whose broad skill is in another field gets its own card. On a skill page: "A specialised version of: …" (link to the broad skill), or the list of its specialised versions, both under the summary.

## Skill page, top to bottom (DECISIONS.md 6.4)

Header (icon, name, summary; top right "Download ↓" and, below it, **See starter kit** from `skill.kit`; DECISIONS.md 6.21) → **Your AI alone vs With this skill** (`compare`, a before/after) → **Why use this skill** (`benefits`) → **Things you can ask** → **Shortcuts** (`commands`, "type this → get that", labelled "Included in Full", with the hint to type **menu**) → **What it does** + **What it can help with** → **Made for you** → **Download**: only the button, then 2 bullets (Full, Simple; from `EDITIONS` in `js/config.js`) → **How to add it to your AI**: pick an AI, then the way you use it, and its guide shows on the page, before downloading. The choice there is carried into the download window, and after a download the page shows the guide for what was downloaded. Last, just before the footer: **A short note**, the skill's notice, in a calm tone with no warning colors (DECISIONS 6.20). Any new warning or safety advice goes there too, never at the top.

## Footer date

No version or date on skill or kit pages. `lastUpdated` from `meta.json` shows once, in the footer under the menu ("Last updated 21 December 2026"), on every page (`js/layout.js`; DECISIONS.md 6.22).

## Editions: Full and Simple, both free (DECISIONS.md 6.11)

The wording is in `js/config.js` (`EDITIONS`, `EDITIONS_FREE`), word for word from the owner. "Both editions are free." shows next to the choice, in the download window only (not on the skill page, DECISIONS.md 6.4). Hovering Full (and a line under the choice) says what Full adds. Never use "paid", "premium", "upgrade" or "economy" for editions.

## Choices: always complete, never empty (DECISIONS.md 6.16-6.18)

- Every AI, every way of using it (CONTRACT.md 2, variants table) and both editions are always shown.
- Something missing from the catalog is **deactivated**: dimmed, dashed border, "Not available" on hover (and read out to screen readers).
- Defaults: Claude, its first way of using it ("Website and apps") and **Full** (marked Recommended; CONTRACT.md 8). Picking another AI selects its first way of using it. If a choice isn't available (e.g. after switching edition), the first available one is selected instead.
- The rules live in `js/data.js` (`getAppChoices`, `getEditionChoices`, `resolveAppChoice`, `resolveEdition`).

## Install guides

Each guide is written once, in its own page, inside `[data-tutorial-steps]`. That part is shown in three places:
- `page`: the guide's own page
- `skill`: the skill page, before downloading
- `dialog`: the download window, right after downloading

Text that fits only some places is marked `data-show="page"`, `data-show="skill dialog"`, etc. `data-fill="skill-name"` / `"skill-name-quoted"` is replaced by the skill's name on skill pages and in the window, and `data-fill="skill-id"` by its folder name (for Claude Code, Codex and Gemini CLI). Image paths must be absolute (`/tutorials/claude/img/...`).

### Screenshots to add (owner, later: DECISIONS.md 6.15)

Each one shows a "Screenshot coming soon" box until the file exists. Save PNGs with exactly these names:

| File | Shows |
|---|---|
| `tutorials/claude/img/03-plugins-add.png` | Claude's left menu: Plugins → Add → Upload plugin |
| `tutorials/claude/img/04-choose-file.png` | Choosing the .zip file |
| `tutorials/claude/img/05-new-chat.png` | A new chat where the skill answers |
| `tutorials/chatgpt/img/03-new-project.png` | ChatGPT: New project and naming it |
| `tutorials/chatgpt/img/04-instructions.png` | The Project instructions with the short text pasted |
| `tutorials/chatgpt/img/05-add-files.png` | The Project files with manager.md and modules.md |
| `tutorials/chatgpt-work/img/03-plugins-skills.png` | ChatGPT work account: Plugins → Plugin Directory → Skills tab |
| `tutorials/chatgpt-work/img/04-add-upload.png` | Add → Upload from your computer |
| `tutorials/claude-code/img/03-skills-list.png` | Claude Code listing the skill after `/skills` |
| `tutorials/gemini-chrome/img/02-chrome-skills.png` | Chrome's `chrome://skills` page |
| `tutorials/gemini-chrome/img/03-create-upload.png` | Create → Upload file |
| `tutorials/gemini-cli/img/03-skills-list.png` | Gemini CLI listing the skill after `/skills list` |
| `tutorials/gemini/img/03-customize-skills.png` | Gemini: Customize → Skills |
| `tutorials/gemini/img/04-create-upload.png` | Skills page: Create → Upload |
| `tutorials/gemini/img/06-slash.png` | Typing / in a chat to pick a skill |
| `tutorials/universal/img/03-paste-in-chat.png` | Any AI chat with the text pasted as the first message |

Hide your name, email and chat history in the screenshots before adding them.

## Rules kept

Zero user data: no tracking, no analytics, no cookies, nothing stored on the device, no outside requests (system fonts, inline icons). One file per download choice. Icons: the list in `js/icons.js` is the one in CONTRACT.md 3; any other name shows a generic icon.
