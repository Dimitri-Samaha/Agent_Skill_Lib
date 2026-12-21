// One guide, rendered from its block file (CONTRACT.md 6.2). Read-only: no download button.
// Block types: h2, h3, p, ul, ol, tip. "html"/"itemsHtml" are escaped by the build (only <strong> and <code>).

import { initLayout, showLoadError } from "./layout.js";
import { getGuide, getGuides } from "./data.js";
import { guideCard } from "./cards.js";
import { iconSvg } from "./icons.js";
import { h } from "./util.js";

const content = document.getElementById("guide-content");
const id = new URLSearchParams(location.search).get("id");

function notFound() {
  initLayout({ title: "Guide not found" });
  content.replaceChildren(
    h("h1", {}, "We couldn't find this guide"),
    h("p", {}, "It may have been renamed or removed."),
    h("p", {}, h("a", { class: "btn btn-primary", href: "/learn/" }, "See all guides"))
  );
}

/** Text with markup if the build gave it, plain text otherwise. */
const rich = (html, text) => (html != null ? { html } : { text });

function slug(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function listItems(block) {
  const items = block.itemsHtml || block.items || [];
  return items.map((item, i) => (block.itemsHtml ? h("li", { html: item }) : h("li", {}, block.items[i])));
}

function renderBlock(block) {
  const { html, text } = rich(block.html, block.text);
  const inner = (tag, attrs = {}) => (html != null ? h(tag, { ...attrs, html }) : h(tag, attrs, text));
  switch (block.type) {
    case "h2":
      // An anchor from the heading's words, so other pages can link to a part (e.g. the kit page).
      return inner("h2", { id: slug(block.text || "") || null });
    case "h3":
      return inner("h3");
    case "p":
      return inner("p");
    case "ul":
      return h("ul", {}, listItems(block));
    case "ol":
      return h("ol", {}, listItems(block));
    case "tip":
      // A calm highlighted note, never a warning (DECISIONS.md 6.20).
      return h(
        "aside",
        { class: "tip" },
        h("span", { class: "tip-icon", html: iconSvg("sparkle", 20) }),
        inner("p")
      );
    default:
      // A block type this website doesn't know yet: show its text so nothing is lost.
      return text ? h("p", {}, text) : null;
  }
}

function render(guide, others) {
  initLayout({ title: guide.title });
  content.replaceChildren(
    ...[
      h(
        "nav",
        { class: "breadcrumb", "aria-label": "Breadcrumb" },
        h("a", { href: "/learn/" }, "Learn"),
        h("span", { "aria-hidden": "true" }, " › "),
        h("span", {}, guide.title)
      ),
      h("h1", {}, guide.title),
      guide.summary ? h("p", { class: "lead" }, guide.summary) : null,
      guide.readingMinutes ? h("p", { class: "small muted reading-time" }, `${guide.readingMinutes}-minute read`) : null,
      h("article", { class: "guide-body" }, guide.blocks.map(renderBlock).filter(Boolean)),
      others.length
        ? h(
            "section",
            { class: "more-guides", "aria-labelledby": "more-title" },
            h("h2", { id: "more-title" }, "Keep reading"),
            h("ul", { class: "card-grid guide-grid" }, others.map(guideCard))
          )
        : null,
    ].filter(Boolean)
  );
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (!id) {
  notFound();
} else {
  try {
    const guide = await getGuide(id);
    if (!guide) notFound();
    else render(guide, (await getGuides()).filter((g) => g.id !== id));
  } catch (err) {
    initLayout({ title: "Guide" });
    showLoadError(content, err);
  }
}
