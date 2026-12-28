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

const skillUrl = (skill) => `/skill.html?id=${encodeURIComponent(skill.id)}`;

/** children: its specialised versions (CONTRACT.md 10), shown as small links inside the card. */
export function skillCard(skill, domain, children = []) {
  return card({
    icon: skill.icon || domain?.icon,
    href: skillUrl(skill),
    title: skill.name,
    text: skill.summary,
    extra: children.length ? specialisedLinks(children, "Specialised versions") : null,
    className: children.length ? "family-card" : "",
  });
}

/** A short list of links to specialised skills (light: chips, not cards). */
export function specialisedLinks(skills, label) {
  const id = `spec-${Math.random().toString(36).slice(2, 8)}`;
  return h(
    "div",
    { class: "spec-links" },
    h("p", { class: "spec-label", id }, label),
    h("ul", { class: "spec-chips", "aria-labelledby": id }, skills.map((s) => h("li", {}, h("a", { href: skillUrl(s) }, s.name))))
  );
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
