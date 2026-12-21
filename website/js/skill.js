// Skill page. Section order decided by the owner (DECISIONS.md 6.4, CONTRACT.md 3):
// things you can ask → what it does + what it can help with → made for you → download (+ editions sentence)
// → install tutorials, visible before downloading → the skill's notice, last and calm (DECISIONS.md 6.20).

import { initLayout, showLoadError } from "./layout.js";
import { getSkill, getDomain, getAppChoices, resolveEdition, getTutorialUrl } from "./data.js";
import { openDownloadDialog } from "./download-dialog.js";
import { aiPicker } from "./ai-picker.js";
import { loadTutorialSteps, enableScreenshotPlaceholders } from "./tutorial.js";
import { iconSvg } from "./icons.js";
import { h, formatDate } from "./util.js";

const content = document.getElementById("skill-content");
const id = new URLSearchParams(location.search).get("id");

function notFound() {
  initLayout({ title: "Skill not found" });
  content.replaceChildren(
    h("h1", {}, "We couldn't find this skill"),
    h("p", {}, "It may have been renamed or removed."),
    h("p", {}, h("a", { class: "btn btn-primary", href: "/" }, "See all skills"))
  );
}

function render(skill, domain) {
  initLayout({ title: skill.name });
  const apps = getAppChoices(skill).filter((a) => a.available);

  // The tutorials section and the download window share the choice (AI, way of using it, edition).
  const install = installSection(skill);
  let editionId = resolveEdition(skill, "economic");
  const openDownload = () =>
    openDownloadDialog(skill, {
      preset: { ...install.picker.value, editionId },
      onDelivered: (choice) => {
        editionId = choice.editionId;
        install.picker.setValue(choice);
      },
    });

  const sections = [
    h(
      "nav",
      { class: "breadcrumb", "aria-label": "Breadcrumb" },
      h("a", { href: "/" }, "All skills"),
      domain ? h("span", { "aria-hidden": "true" }, " › ") : null,
      domain ? h("span", {}, domain.name) : null
    ),

    h(
      "header",
      { class: "skill-header" },
      h("span", { class: "skill-icon", html: iconSvg(skill.icon || domain?.icon, 32) }),
      h("div", { class: "skill-header-text" }, h("h1", {}, skill.name), skill.summary ? h("p", { class: "lead" }, skill.summary) : null),
      h("a", { class: "btn btn-secondary skill-jump", href: "#download" }, "Download ↓")
    ),

    // 1. Things you can ask (prominent)
    skill.examples?.length
      ? h(
          "section",
          { class: "skill-section asks", "aria-labelledby": "asks-title" },
          h("h2", { id: "asks-title" }, "Things you can ask"),
          h("p", { class: "muted" }, "Once it's added, just ask in your own words. For example:"),
          h("ul", { class: "ask-grid" }, skill.examples.map((ex) => h("li", {}, h("q", {}, ex))))
        )
      : null,

    // 2. What it does + What it can help with
    h(
      "div",
      { class: "skill-section two-col" },
      h("section", { "aria-labelledby": "does-title" }, h("h2", { id: "does-title" }, "What it does"), h("p", {}, skill.description)),
      skill.modules?.length
        ? h(
            "section",
            { "aria-labelledby": "helps-title" },
            h("h2", { id: "helps-title" }, "What it can help with"),
            h("ul", { class: "check-list" }, skill.modules.map((m) => h("li", {}, m)))
          )
        : null
    ),

    // 3. Made for you (small, eye-catching)
    skill.madeFor?.length
      ? h(
          "section",
          { class: "skill-section made-for", "aria-labelledby": "madefor-title" },
          h("h2", { id: "madefor-title" }, "Made for you"),
          h(
            "ul",
            { class: "made-for-list" },
            skill.madeFor.map((who) => h("li", {}, h("span", { class: "made-for-icon", html: iconSvg("people", 18) }), who))
          ),
          h("p", { class: "small muted" }, "It adapts to you: the first time, it may ask 2 or 3 short questions about your work. You can always skip them.")
        )
      : null,

    // 4. Download, then the editions sentence
    h(
      "section",
      { class: "skill-section download-section", id: "download", "aria-labelledby": "download-title" },
      h("h2", { id: "download-title" }, "Download"),
      h(
        "div",
        { class: "download-box" },
        h("button", { type: "button", class: "btn btn-primary btn-large", onclick: openDownload }, "Download"),
        h(
          "div",
          {},
          h("p", {}, h("strong", {}, "Free."), ` For ${listJoin(apps.map((a) => (a.id === "universal" ? "other AIs" : a.name)))}.`),
          h("p", { class: "muted" }, "You'll choose your AI, and you get one file.")
        )
      ),
      h("p", { class: "edition-note" }, editionSentence()),
      metaLine(skill) ? h("p", { class: "small muted" }, metaLine(skill)) : null
    ),

    // 5. Install tutorials, before downloading
    install.el,

    // Last, just before the footer: the skill's notice, in a calm tone (DECISIONS.md 6.20).
    // Never at the top and never in warning colors: it must not scare the visitor away.
    skill.notice
      ? h(
          "section",
          { class: "skill-section skill-notes", "aria-labelledby": "notes-title" },
          h("h2", { id: "notes-title" }, "A short note"),
          h("p", {}, skill.notice)
        )
      : null,
  ];
  // Sections a skill doesn't have (no notice, no examples...) are null: leave them out.
  content.replaceChildren(...sections.filter(Boolean));

  // The page is built after loading, so jump to #download / #install ourselves.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  if (new URLSearchParams(location.search).has("download")) openDownload();
}

function installSection(skill) {
  const steps = h("div", { class: "install-steps", "aria-live": "polite" });
  let shown = null;

  function showTutorial({ appId, variantId }) {
    const url = getTutorialUrl(appId, variantId);
    if (!url || url === shown) return;
    shown = url;
    steps.replaceChildren(h("p", { class: "muted" }, "Loading the steps…"));
    loadTutorialSteps(url, { skillName: skill.name, skillId: skill.id, context: "skill" })
      .then((fragment) => {
        if (shown !== url) return; // the user picked something else meanwhile
        steps.replaceChildren(fragment, h("p", { class: "small" }, h("a", { href: url }, "Open this guide on its own page")));
        enableScreenshotPlaceholders(steps);
      })
      .catch(() => steps.replaceChildren(h("p", {}, "The steps couldn't be loaded. ", h("a", { href: url }, "Open the guide"), ".")));
  }

  // Pre-selected (Claude, its first way of using it), so a tutorial always shows (DECISIONS.md 6.17).
  const picker = aiPicker({ choices: getAppChoices(skill), style: "pills", onChange: showTutorial });
  showTutorial(picker.value);

  const el = h(
    "section",
    { class: "skill-section install", id: "install", "aria-labelledby": "install-title" },
    h("h2", { id: "install-title" }, "How to add it to your AI"),
    h("p", { class: "muted" }, "Pick your AI and how you use it. You can read the steps now, before downloading."),
    picker.el,
    steps
  );
  return { el, picker };
}

/** One or two sentences on Economic vs Full, under the Download button (DECISIONS.md 6.4).
 *  Both editions are presented as existing (DECISIONS.md 6.16); a missing one is deactivated in the window. */
function editionSentence() {
  return "When you download, you choose the edition. Economic is lighter and quicker for the AI to read, and works well on free plans. Full includes everything, with more detail, and suits paid plans best.";
}

function metaLine(skill) {
  const parts = [];
  if (skill.version) parts.push(`Version ${skill.version}`);
  if (skill.updated) parts.push(`updated ${formatDate(skill.updated)}`);
  return parts.join(", ");
}

function listJoin(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

if (!id) {
  notFound();
} else {
  try {
    const skill = await getSkill(id);
    if (!skill) notFound();
    else render(skill, await getDomain(skill.domain));
  } catch (err) {
    initLayout({ title: "Skill" });
    showLoadError(content, err);
  }
}
