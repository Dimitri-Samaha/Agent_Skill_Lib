# Website

The public website: find a skill, read the install steps, download it for your AI.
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
| Home: pitch, search, skills by domain | `index.html`, `js/home.js` |
| Skill page | `skill.html?id=<skill id>`, `js/skill.js` |
| "Which AI do you use?" + "How do you use it?" | `js/ai-picker.js`, used by the skill page and the download window |
| Download window (AI, way of using it, edition; one download, then the guide) | `js/download-dialog.js` |
| Install guides, one per way of using each AI | `tutorials/<claude, claude-code, chatgpt, chatgpt-work, codex, gemini, gemini-chrome, gemini-cli, universal>/index.html` |
| Screenshots for the guides | `tutorials/<name>/img/` (see below) |
| About (with every protection), Contact, Privacy | `about.html`, `contact.html`, `privacy.html` |
| Styles (light and dark) | `css/site.css` |

## The data

The site reads `/dist/`, which is `website/dist/`: a copy of the build's `dist/`, written by the build itself (CONTRACT.md 4b). Never edit it by hand. Every page gets skills only through `js/data.js`. To move to a backend later, change only `js/data.js`.

`mock-dist/` holds 3 fake skills in the same format, made by `python tools/make_mock_dist.py`. It's kept as a test set because it has things the real skills don't have yet: a Full edition (Teacher), and in that Full edition two ways of using an AI left out on purpose (Gemini CLI, Codex) to see them deactivated. To try it, set `dataBaseUrl: "/mock-dist/"` in `js/config.js`, and set it back to `"/dist/"` afterwards.

## Skill page, top to bottom (DECISIONS.md 6.4)

Header (icon, name, summary, a "Download ↓" shortcut) → **Things you can ask** → **What it does** + **What it can help with** → **Made for you** → **Download** + 1–2 sentences on Economic vs Full → **How to add it to your AI**: pick an AI, then the way you use it, and its guide shows on the page, before downloading. The choice there is carried into the download window, and after a download the page shows the guide for what was downloaded. Last, just before the footer: **A short note**, the skill's notice, in a calm tone with no warning colors (DECISIONS 6.20). Any new warning or safety advice goes there too, never at the top.

## Choices: always complete, never empty (DECISIONS.md 6.16-6.18)

- Every AI, every way of using it (CONTRACT.md 2, variants table) and both editions are always shown.
- Something missing from the catalog is **deactivated**: dimmed, dashed border, "Not available" on hover (and read out to screen readers).
- Defaults: Claude, its first way of using it ("Website and apps") and Economic. Picking another AI selects its first way of using it. If a choice isn't available (e.g. after switching edition), the first available one is selected instead.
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
