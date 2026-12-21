// Skill page. Section order decided by the owner (DECISIONS.md 6.4, 6.21-6.23, CONTRACT.md 3, 7 and 9):
// header (top right: "Download ↓", "See starter kit" below it) → without vs with → why use this skill
// → things you can ask → shortcuts (Full) → what it does + what it can help with → made for you
// → download (only the button, then 2 bullets: Full, Simple) → install tutorials, visible before downloading
// → the skill's notice, last and calm (DECISIONS.md 6.20). No version or date on the page (6.22).

import { initLayout, showLoadError } from "./layout.js";
import { getSkill, getDomain, getKit, getAppChoices, resolveEdition, getTutorialUrl } from "./data.js";
import { EDITIONS } from "./config.js";
import { openDownloadDialog } from "./download-dialog.js";
import { aiPicker } from "./ai-picker.js";
import { loadTutorialSteps, enableScreenshotPlaceholders } from "./tutorial.js";
import { iconSvg } from "./icons.js";
import { compareSection } from "./cards.js";
import { h } from "./util.js";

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

function render(skill, domain, kit) {
  initLayout({ title: skill.name });

  // The tutorials section and the download window share the choice (AI, way of using it, edition).
  const install = installSection(skill);
  let editionId = resolveEdition(skill, EDITIONS[0].id); // Full by default (DECISIONS.md 6.17)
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
      domain ? h("a", { href: `/domain.html?id=${encodeURIComponent(domain.id)}` }, domain.name) : null
    ),

    h(
      "header",
      { class: "skill-header" },
      h("span", { class: "skill-icon", html: iconSvg(skill.icon || domain?.icon, 32) }),
      h("div", { class: "skill-header-text" }, h("h1", {}, skill.name), skill.summary ? h("p", { class: "lead" }, skill.summary) : null),
      // Top right: "Download ↓" and, below it, "See starter kit" (DECISIONS.md 6.21).
      h(
        "div",
        { class: "header-actions" },
        h("a", { class: "btn btn-primary", href: "#download" }, "Download ↓"),
        kit ? h("a", { class: "btn btn-secondary", href: `/kits/kit.html?id=${encodeURIComponent(kit.id)}` }, "See starter kit") : null
      )
    ),

    // Without vs with: the proof that the skill is worth it, high on the page (CONTRACT.md 9).
    skill.compare?.without && skill.compare?.with ? compareSection(skill.compare, "Your AI alone", "With this skill") : null,

    // Why use this skill: the main selling point, so right under the header (CONTRACT.md 7, benefits).
    skill.benefits?.length
      ? h(
          "section",
          { class: "skill-section benefits", "aria-labelledby": "benefits-title" },
          h("h2", { id: "benefits-title" }, "Why use this skill"),
          h("p", { class: "muted" }, "What you get that your AI alone doesn't give you:"),
          h(
            "ul",
            { class: "benefit-list" },
            skill.benefits.map((b) => h("li", {}, h("span", { class: "benefit-icon", html: iconSvg("sparkle", 18) }), h("span", {}, b)))
          )
        )
      : null,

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

    // Shortcuts: "type this → get that", included in the Full edition (CONTRACT.md 7, commands).
    skill.commands?.length ? shortcutsSection(skill.commands) : null,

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

    // 4. Download
    h(
      "section",
      { class: "skill-section download-section", id: "download", "aria-labelledby": "download-title" },
      h("h2", { id: "download-title" }, "Download"),
      // Only the button, then 2 bullets on our 2 products (DECISIONS.md 6.4). "Both editions are free"
      // is in the download window, not here.
      h("button", { type: "button", class: "btn btn-primary btn-large", onclick: openDownload }, "Download"),
      h(
        "ul",
        { class: "edition-bullets" },
        EDITIONS.map((e) => h("li", {}, h("strong", {}, `${e.name}: `), e.hint))
      )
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

function shortcutsSection(commands) {
  return h(
    "section",
    { class: "skill-section shortcuts", "aria-labelledby": "shortcuts-title" },
    h("h2", { id: "shortcuts-title" }, "Shortcuts ", h("span", { class: "tag tag-soft" }, "Included in Full")),
    h(
      "p",
      { class: "muted" },
      "Type a shortcut in your AI and get a ready result in one message. Replace the parts in [square brackets]. Forgot them? Type ",
      h("strong", {}, "menu"),
      " in your AI to see them all."
    ),
    h(
      "ul",
      { class: "shortcut-list" },
      commands.map((c) =>
        h(
          "li",
          {},
          h("code", { class: "shortcut-say" }, c.say),
          h("span", { class: "shortcut-arrow", "aria-hidden": "true" }, "→"),
          h("span", { class: "visually-hidden" }, " gives "),
          h("span", { class: "shortcut-does" }, c.does)
        )
      )
    )
  );
}

if (!id) {
  notFound();
} else {
  try {
    const skill = await getSkill(id);
    if (!skill) notFound();
    else {
      const [domain, kit] = await Promise.all([getDomain(skill.domain), skill.kit ? getKit(skill.kit) : null]);
      render(skill, domain, kit);
    }
  } catch (err) {
    initLayout({ title: "Skill" });
    showLoadError(content, err);
  }
}
