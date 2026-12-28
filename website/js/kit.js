// Kit page (CONTRACT.md 6.1 and 9). Like a skill page, but simpler: no edition, no choice of AI.
// Header (headline; top right: "Download ↓", "See skills" below it)
// → why you need it → what changes → what it is + what's inside → made for you
// → get it (fastest: Copy the 2-minute personalization prompt; or copy the ready-made rules; or the whole zip)
// → where to paste it → skills that go with it → notice, last and calm (DECISIONS.md 6.20). No date (6.22).

import { initLayout, showLoadError } from "./layout.js";
import { getKit, getDomain, getCatalog, dataUrl, getText } from "./data.js";
import { skillCard } from "./cards.js";
import { iconSvg } from "./icons.js";
import { h, copyButton, startDownload, formatSize } from "./util.js";

const content = document.getElementById("kit-content");
const id = new URLSearchParams(location.search).get("id");

// The part of the Getting started guide that explains custom instructions, memory and Projects.
const SETUP_GUIDE = "/learn/guide.html?id=getting-started#setting-it-up-once-instead-of-explaining-every-time";

function notFound() {
  initLayout({ title: "Kit not found" });
  content.replaceChildren(
    h("h1", {}, "We couldn't find this kit"),
    h("p", {}, "It may have been renamed or removed."),
    h("p", {}, h("a", { class: "btn btn-primary", href: "/kits/" }, "See all kits"))
  );
}

function render(kit, domain, skills, domains) {
  initLayout({ title: kit.name });

  const sections = [
    h(
      "nav",
      { class: "breadcrumb", "aria-label": "Breadcrumb" },
      h("a", { href: "/kits/" }, "Kits"),
      h("span", { "aria-hidden": "true" }, " › "),
      h("span", {}, kit.name)
    ),

    h(
      "header",
      { class: "skill-header" },
      h("span", { class: "skill-icon", html: iconSvg(kit.icon || domain?.icon, 32) }),
      h(
        "div",
        { class: "skill-header-text" },
        h("p", { class: "eyebrow" }, domain ? `Starter kit for ${domain.name}` : "Starter kit"),
        h("h1", {}, kit.name),
        kit.headline || kit.summary ? h("p", { class: "lead" }, kit.headline || kit.summary) : null
      ),
      // Top right: "Download ↓" and, below it, "See skills" (DECISIONS.md 6.21, CONTRACT.md 9):
      // the skills that go with a field's kit, or the whole catalog for a kit for everyone.
      h(
        "div",
        { class: "header-actions" },
        h("a", { class: "btn btn-primary", href: "#get" }, "Download ↓"),
        h("a", { class: "btn btn-secondary", href: skills.length ? "#skills" : "/" }, "See skills")
      )
    ),

    // No before/after here: those texts are not recorded AI answers and must not look like them (CONTRACT.md 12).

    kit.benefits?.length
      ? h(
          "section",
          { class: "skill-section benefits", "aria-labelledby": "benefits-title" },
          h("h2", { id: "benefits-title" }, "Why you need it"),
          h(
            "ul",
            { class: "benefit-list" },
            kit.benefits.map((b) => h("li", {}, h("span", { class: "benefit-icon", html: iconSvg("sparkle", 18) }), h("span", {}, b)))
          )
        )
      : null,

    kit.changes?.length
      ? h(
          "section",
          { class: "skill-section", "aria-labelledby": "changes-title" },
          h("h2", { id: "changes-title" }, "What changes in your AI's answers"),
          h("ul", { class: "check-list change-list" }, kit.changes.map((c) => h("li", {}, c)))
        )
      : null,

    h(
      "div",
      { class: "skill-section two-col" },
      h("section", { "aria-labelledby": "what-title" }, h("h2", { id: "what-title" }, "What it is"), h("p", {}, kit.description)),
      h(
        "section",
        { "aria-labelledby": "inside-title" },
        h("h2", { id: "inside-title" }, "What's inside"),
        h(
          "ul",
          { class: "check-list" },
          kit.includes?.length
            ? kit.includes.map((i) => h("li", {}, i))
            : [h("li", {}, "Rules for your AI, ready to paste"), (kit.templates || []).map((t) => h("li", {}, `Template: ${t}`)), h("li", {}, "A short how-to")]
        )
      )
    ),

    kit.madeFor?.length
      ? h(
          "section",
          { class: "skill-section made-for", "aria-labelledby": "madefor-title" },
          h("h2", { id: "madefor-title" }, "Made for you"),
          h(
            "ul",
            { class: "made-for-list" },
            kit.madeFor.map((who) => h("li", {}, h("span", { class: "made-for-icon", html: iconSvg("people", 18) }), who))
          )
        )
      : null,

    getSection(kit),
    whereSection(),

    // The skills that go with this kit (kit.skills). "See skills" at the top jumps here.
    skills.length
      ? h(
          "section",
          { class: "skill-section kit-band", id: "skills", "aria-labelledby": "skills-title" },
          h("h2", { id: "skills-title" }, "Skills that go with it"),
          h("p", { class: "muted" }, "A kit sets how your AI answers. A skill gives it know-how for your tasks. They work well together."),
          h("ul", { class: "card-grid" }, skills.map((sk) => skillCard(sk, domains.find((d) => d.id === sk.domain))))
        )
      : null,

    // Last, just before the footer, calm (DECISIONS.md 6.20). Kits have none today; ready if the build adds one.
    kit.notice
      ? h(
          "section",
          { class: "skill-section skill-notes", "aria-labelledby": "notes-title" },
          h("h2", { id: "notes-title" }, "A short note"),
          h("p", {}, kit.notice)
        )
      : null,
  ];

  content.replaceChildren(...sections.filter(Boolean));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

/** A text file from the catalog, in a read-only box, with a Copy button. */
function textToCopy(path, label, rows) {
  const box = h("textarea", { class: "text-box", rows, readonly: true, "aria-label": label }, "Loading…");
  box.addEventListener("focus", () => box.select());
  const load = getText(path).then((text) => (box.value = text));
  load.catch(() => (box.value = "The text couldn't be loaded here. You can download the kit instead."));
  const copy = async () => {
    await load.catch(() => {});
    return box.value;
  };
  return { box, copy };
}

/** Get it (DECISIONS.md 6.23-6.24, CONTRACT.md 9 and 11): the fastest way first, a one-click Copy of the
 *  2-minute personalization prompt; then the ready-made rules to copy as they are; then the whole kit. */
function getSection(kit) {
  const parts = [];

  if (kit.personalize?.path) {
    const prompt = textToCopy(kit.personalize.path, "The personalization prompt", 12);
    parts.push(
      h(
        "div",
        { class: "panel personalize" },
        h("p", { class: "eyebrow" }, "The fastest way"),
        h("h3", {}, "Make it yours in 2 minutes"),
        h("p", {}, "Your AI asks you a few questions, then writes rules that fit you exactly."),
        h(
          "ol",
          { class: "personalize-steps" },
          h("li", {}, "Copy the prompt."),
          h("li", {}, "Paste it into a new chat with your AI, and answer its questions."),
          h("li", {}, "Your AI writes your own rules. Paste them in one of the places below.")
        ),
        h("div", { class: "panel-actions" }, copyButton(prompt.copy, "Copy the prompt")),
        h("details", { class: "see-text" }, h("summary", {}, "See the prompt"), prompt.box)
      )
    );
  } else if (kit.download?.path) {
    // Older data without the loose prompt file: it's only inside the zip.
    parts.push(
      h(
        "div",
        { class: "panel personalize" },
        h("p", { class: "eyebrow" }, "The fastest way"),
        h("h3", {}, "Make it yours in 2 minutes"),
        h("p", {}, "Download the kit, open ", h("strong", {}, "personalize-prompt.txt"), " inside it, and paste its text into a new chat with your AI. It asks you a few questions, then writes your own rules.")
      )
    );
  }

  if (kit.rules?.path) {
    const rules = textToCopy(kit.rules.path, "The ready-made rules of this kit", 10);
    parts.push(
      h(
        "div",
        { class: "panel" },
        h("h3", {}, "Or copy the ready-made rules"),
        h("p", { class: "small muted" }, "Change the parts in [square brackets] to fit you, or delete them. Then paste the text in one of the places below."),
        rules.box,
        h("div", { class: "panel-actions" }, copyButton(rules.copy, "Copy the rules"))
      )
    );
  }

  if (kit.download?.path) {
    const url = dataUrl(kit.download.path);
    const started = h("p", { class: "notice notice-ok", role: "status", hidden: true }, "Your download has started. The file is usually in your Downloads folder.");
    parts.push(
      h(
        "div",
        { class: "download-box" },
        h(
          "button",
          {
            type: "button",
            class: "btn btn-secondary btn-large",
            onclick: () => {
              startDownload(url);
              started.hidden = false;
            },
          },
          "Download the kit"
        ),
        h(
          "div",
          {},
          h("p", {}, h("strong", {}, "Everything in one file."), " The rules, the 2-minute prompt, the templates and a short how-to."),
          h("p", { class: "muted" }, `Free. One .zip file${kit.download.sizeBytes ? ` (${formatSize(kit.download.sizeBytes)})` : ""}, for Claude, ChatGPT, Gemini and other AIs.`)
        )
      ),
      started
    );
  }

  return h(
    "section",
    { class: "skill-section download-section", id: "get", "aria-labelledby": "get-title" },
    h("h2", { id: "get-title" }, "Get it"),
    h("p", {}, "Nothing to install. A kit is a short text you paste into your AI once."),
    parts.length ? parts : h("p", { class: "muted" }, "This kit is coming soon.")
  );
}

/** Generic: the same three places in every AI (CONTRACT.md 6.1; the Getting started guide explains them). */
function whereSection() {
  return h(
    "section",
    { class: "skill-section install", id: "where", "aria-labelledby": "where-title" },
    h("h2", { id: "where-title" }, "Where to paste it"),
    h("p", {}, "Paste your rules (the ones your AI wrote, or ours) in one of these places. It works the same way in Claude, ChatGPT, Gemini and other AIs."),
    h(
      "ul",
      { class: "where-list" },
      h(
        "li",
        {},
        h("strong", {}, "Custom instructions"),
        " (also called personalization or preferences, in your AI's settings). The rules then apply to all your chats. The best place for kits for everyone."
      ),
      h(
        "li",
        {},
        h("strong", {}, "A Project's instructions."),
        " The rules apply only to the chats in that Project. Handy for a work kit, so your other chats stay as they are."
      ),
      h("li", {}, h("strong", {}, "Memory."), " Paste the rules in a chat and ask: “Remember these rules for our future chats.”")
    ),
    h("p", {}, "You can change or remove the rules at any time. Not sure where these are in your AI? ", h("a", { href: SETUP_GUIDE }, "The Getting started guide explains it"), ".")
  );
}

if (!id) {
  notFound();
} else {
  try {
    const kit = await getKit(id);
    if (!kit) notFound();
    else {
      const domain = kit.group !== "general" ? await getDomain(kit.group) : null;
      const { skills: allSkills, domains } = await getCatalog();
      const skills = (kit.skills || []).map((sid) => allSkills.find((sk) => sk.id === sid)).filter(Boolean);
      render(kit, domain, skills, domains);
    }
  } catch (err) {
    initLayout({ title: "Kit" });
    showLoadError(content, err);
  }
}
