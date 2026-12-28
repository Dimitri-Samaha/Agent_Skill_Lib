// Skill page, top to bottom (RnD/02-build-brief.md 2.4, which replaces DECISIONS.md 6.4 and 6.21):
// field link, name, summary → Try it now → What you get (+ "Things you can ask" on skills that aren't featured)
// → See the difference (only with real "proof") → Keep this skill (download, 2 edition bullets, tutorials folded)
// → Shortcuts (4, the rest folded) → Made for you (+ "Everything it can do" folded) → More specific versions
// → Share this skill (+ the field's starter kit) → the notice, last and calm (DECISIONS.md 6.20).
// "compare" is never shown (DECISIONS.md 6.28). No version or date (6.22).

import { initLayout, showLoadError } from "./layout.js";
import { getSkill, getDomain, getKit, getRelatedSkills, getFeaturedInfo, getAppChoices, resolveEdition, getTutorialUrl } from "./data.js";
import { EDITIONS } from "./config.js";
import { openDownloadDialog } from "./download-dialog.js";
import { aiPicker } from "./ai-picker.js";
import { loadTutorialSteps, enableScreenshotPlaceholders } from "./tutorial.js";
import { tryBox, bindTryBox } from "./try-box.js";
import { h, copyText, formatDate } from "./util.js";

const content = document.getElementById("skill-content");
const id = new URLSearchParams(location.search).get("id");

const SHORTCUTS_SHOWN = 4;

function notFound() {
  initLayout({ title: "Skill not found" });
  content.replaceChildren(
    h("h1", {}, "We couldn't find this skill"),
    h("p", {}, "It may have been renamed or removed."),
    h("p", {}, h("a", { class: "btn btn-primary", href: "/" }, "See all skills"))
  );
}

const skillHref = (s) => `/skill.html?id=${encodeURIComponent(s.id)}`;
const fieldHref = (d) => `/domain.html?id=${encodeURIComponent(d.id)}`;
const kitHref = (k) => `/kits/kit.html?id=${encodeURIComponent(k.id)}`;

function render(skill, domain, kit, related, featured) {
  initLayout({ title: skill.name });

  // The tutorials and the download window share the choice (AI, way of using it, edition).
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

  const tryEl = skill.try?.template ? tryBox(skill.try) : null;

  const sections = [
    // 1. Link back to the field, then the name and summary
    domain ? h("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, h("a", { href: fieldHref(domain) }, `← ${domain.name}`)) : null,
    h("header", { class: "skill-title" }, h("h1", {}, skill.name), skill.summary ? h("p", { class: "lead" }, skill.summary) : null),

    // 2. Try it now
    tryEl,

    // 3. What you get, then the examples on skills whose try box has no examples of its own
    skill.benefits?.length
      ? h(
          "section",
          { class: "skill-section", "aria-labelledby": "get-title" },
          h("h2", { id: "get-title" }, "What you get"),
          h("ul", { class: "check-list check-list-strong" }, skill.benefits.map((b) => h("li", {}, b)))
        )
      : null,
    !featured && skill.examples?.length
      ? h(
          "section",
          { class: "skill-section", "aria-labelledby": "asks-title" },
          h("h2", { id: "asks-title" }, "Things you can ask"),
          h("ul", { class: "ask-list" }, skill.examples.map((ex) => h("li", {}, ex)))
        )
      : null,

    // 4. See the difference: only real, recorded answers (CONTRACT.md 12). No proof, no section.
    skill.proof?.without && skill.proof?.with ? proofSection(skill.proof) : null,

    // 5. Keep this skill
    h(
      "section",
      { class: "skill-section keep", id: "keep", "aria-labelledby": "keep-title" },
      h("span", { id: "download" }), // old links to #download
      h("h2", { id: "keep-title" }, "Keep this skill"),
      h("p", {}, "Add it to your AI once and stop pasting. It takes a few minutes, on a computer."),
      h("button", { type: "button", class: "btn btn-primary btn-large", onclick: openDownload }, "Download"),
      h("ul", { class: "edition-bullets" }, EDITIONS.map((e) => h("li", {}, h("strong", {}, `${e.name}: `), e.hint))),
      install.el
    ),

    // 6. Shortcuts: the first 4, the rest folded
    skill.commands?.length ? shortcutsSection(skill.commands) : null,

    // 7. Made for you, and everything it can do (folded)
    madeForSection(skill),

    // 8. More specific versions (folded), or the broader skill
    relatedSection(related),

    // 9. Share, then the field's starter kit
    shareSection(skill, kit),

    // 10. The notice, last and calm (DECISIONS.md 6.20)
    skill.notice
      ? h(
          "section",
          { class: "skill-section skill-notes", "aria-labelledby": "notes-title" },
          h("h2", { id: "notes-title" }, "A short note"),
          h("p", {}, skill.notice)
        )
      : null,
  ];
  content.replaceChildren(...sections.filter(Boolean));
  if (tryEl) bindTryBox(tryEl);

  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest("details")) target.closest("details").open = true;
    target?.scrollIntoView();
  }
  if (new URLSearchParams(location.search).has("download")) openDownload();
}

function proofSection(proof) {
  const meta = [proof.ai, proof.date ? formatDate(proof.date) : null].filter(Boolean).join(", ");
  return h(
    "section",
    { class: "skill-section proof", "aria-labelledby": "proof-title" },
    h("h2", { id: "proof-title" }, "See the difference"),
    h("p", { class: "muted" }, "Same AI, same question. Real answers", proof.extract ? ", shortened by cutting only." : ", not edited."),
    h("p", {}, h("strong", {}, "The question: "), proof.request),
    h(
      "div",
      { class: "proof-pair" },
      h("div", { class: "proof-without" }, h("h3", {}, "Without the skill"), h("p", { class: "proof-text" }, proof.without)),
      h("div", { class: "proof-with" }, h("h3", {}, "With the skill"), h("p", { class: "proof-text" }, proof.with))
    ),
    meta ? h("p", { class: "small muted" }, meta) : null
  );
}

function madeForSection(skill) {
  const more = [skill.description ? h("p", {}, skill.description) : null, skill.modules?.length ? h("ul", { class: "check-list" }, skill.modules.map((m) => h("li", {}, m))) : null].filter(Boolean);
  if (!skill.madeFor?.length && !more.length) return null;
  return h(
    "section",
    { class: "skill-section", "aria-labelledby": "madefor-title" },
    h("h2", { id: "madefor-title" }, "Made for you"),
    skill.madeFor?.length ? h("ul", { class: "tag-list" }, skill.madeFor.map((who) => h("li", {}, who))) : null,
    more.length ? h("details", { class: "fold" }, h("summary", {}, "Everything it can do"), ...more) : null
  );
}

function relatedSection({ parent, children }) {
  if (!parent && !children.length) return null;
  return h(
    "section",
    { class: "skill-section", "aria-labelledby": "related-title" },
    h("h2", { id: "related-title", class: "visually-hidden" }, "Related skills"),
    parent ? h("p", {}, "A more specific version of ", h("a", { href: skillHref(parent) }, parent.name), ".") : null,
    children.length
      ? h(
          "details",
          { class: "fold" },
          h("summary", {}, `More specific versions (${children.length})`),
          h("ul", { class: "spec-chips" }, children.map((c) => h("li", {}, h("a", { href: skillHref(c) }, c.name))))
        )
      : null
  );
}

/** The phone's share menu where it exists, otherwise copy the link. */
function shareSection(skill, kit) {
  const status = h("span", { class: "small muted", role: "status" });
  const url = new URL(skillHref(skill), location.origin).href;
  const share = async () => {
    // The system share menu on phones and tablets; on computers, copying the link is simpler.
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: `${skill.name}: a free skill for your AI`, url });
      } catch {
        /* closed by the user */
      }
      return;
    }
    status.textContent = (await copyText(url)) ? "Link copied." : "Copy the address from your browser's address bar.";
  };
  return h(
    "section",
    { class: "skill-section share", "aria-labelledby": "share-title" },
    h("h2", { id: "share-title" }, "Know someone who needs this?"),
    h("p", { class: "share-row" }, h("button", { type: "button", class: "btn btn-secondary", onclick: share }, "Share this skill"), " ", status),
    kit ? h("p", { class: "small" }, "Want your AI to know your style and formats too? ", h("a", { href: kitHref(kit) }, `See the starter kit for this field`), ".") : null
  );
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
  // Folded (brief 2.4): the steps load the first time it is opened.
  const picker = aiPicker({ choices: getAppChoices(skill), style: "pills", onChange: (v) => el.open && showTutorial(v) });

  const el = h(
    "details",
    { class: "fold install", id: "install" },
    h("summary", {}, "How to add it to your AI"),
    h("p", { class: "muted" }, "Pick your AI and how you use it. You can read the steps now, before downloading."),
    picker.el,
    steps
  );
  el.addEventListener("toggle", () => el.open && showTutorial(picker.value));
  return { el, picker };
}

function shortcutsSection(commands) {
  const item = (c) =>
    h(
      "li",
      {},
      h("code", { class: "shortcut-say" }, c.say),
      h("span", { class: "shortcut-arrow", "aria-hidden": "true" }, "→"),
      h("span", { class: "visually-hidden" }, " gives "),
      h("span", { class: "shortcut-does" }, c.does)
    );
  const rest = commands.slice(SHORTCUTS_SHOWN);
  return h(
    "section",
    { class: "skill-section shortcuts", "aria-labelledby": "shortcuts-title" },
    h("h2", { id: "shortcuts-title" }, "Shortcuts ", h("span", { class: "tag tag-soft" }, "Included in Full")),
    h("p", { class: "muted" }, "Once it's added, type one of these. Replace the parts in [square brackets]. Forgot them? Type ", h("strong", {}, "menu"), " in your AI."),
    h("ul", { class: "shortcut-list" }, commands.slice(0, SHORTCUTS_SHOWN).map(item)),
    rest.length ? h("details", { class: "fold" }, h("summary", {}, `See all shortcuts (${commands.length})`), h("ul", { class: "shortcut-list" }, rest.map(item))) : null
  );
}

if (!id) {
  notFound();
} else {
  try {
    const skill = await getSkill(id);
    if (!skill) notFound();
    else {
      const [domain, kit, related, featured] = await Promise.all([
        getDomain(skill.domain),
        skill.kit ? getKit(skill.kit) : null,
        getRelatedSkills(skill),
        getFeaturedInfo(skill.id),
      ]);
      render(skill, domain, kit, related, featured);
    }
  } catch (err) {
    initLayout({ title: "Skill" });
    showLoadError(content, err);
  }
}
