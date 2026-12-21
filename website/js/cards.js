// Cards shared by the lists (home, field pages, kits, learn). Each returns an <li> for a .card-grid.

import { iconSvg } from "./icons.js";
import { h } from "./util.js";

function card({ icon, href, title, text, extra, className = "" }) {
  return h(
    "li",
    { class: `card icon-card ${className}`.trim() },
    h("span", { class: "card-icon", html: iconSvg(icon, 22) }),
    h("div", {}, h("h3", {}, h("a", { href, class: "card-link" }, title)), h("p", {}, text), extra || null)
  );
}

export function skillCard(skill, domain) {
  return card({
    icon: skill.icon || domain?.icon,
    href: `/skill.html?id=${encodeURIComponent(skill.id)}`,
    title: skill.name,
    text: skill.summary,
  });
}

/** domain: shown as a small label, for lists that mix kits of several fields. */
export function kitCard(kit, domain = null) {
  return card({
    icon: kit.icon || domain?.icon,
    href: `/kits/kit.html?id=${encodeURIComponent(kit.id)}`,
    title: kit.name,
    text: kit.summary,
    extra: domain ? h("p", { class: "card-meta" }, `For ${domain.name}`) : null,
    className: "kit-card",
  });
}

export function guideCard(guide) {
  return card({
    icon: guide.icon,
    href: `/learn/guide.html?id=${encodeURIComponent(guide.id)}`,
    title: guide.title,
    text: guide.summary,
    extra: guide.readingMinutes ? h("p", { class: "card-meta" }, `${guide.readingMinutes}-minute read`) : null,
    className: "guide-card",
  });
}

/** Two cards side by side: the plain AI, then the AI with the skill or kit. Shared with the kit page. */
export function compareSection({ without, with: withIt }, leftLabel, rightLabel, quoted = false) {
  const text = (t) => (quoted ? h("q", {}, t.replace(/^["“]|["”]$/g, "")) : t);
  return h(
    "section",
    { class: "skill-section compare", "aria-labelledby": "compare-title" },
    h("h2", { id: "compare-title", class: "visually-hidden" }, `${leftLabel} vs ${rightLabel.toLowerCase()}`),
    h(
      "div",
      { class: "compare-grid" },
      h("div", { class: "compare-card compare-without" }, h("p", { class: "compare-label" }, leftLabel), h("p", { class: "compare-text" }, text(without))),
      h("span", { class: "compare-arrow", "aria-hidden": "true" }, "→"),
      h("div", { class: "compare-card compare-with" }, h("p", { class: "compare-label" }, h("span", { html: iconSvg("sparkle", 16) }), rightLabel), h("p", { class: "compare-text" }, text(withIt)))
    )
  );
}
