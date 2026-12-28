// A field's page: its skills, then its starter kit (CONTRACT.md 6.3: kits of a domain also on the domain's page).
// Broad skills are cards; their specialised versions are small links inside the card (CONTRACT.md 10).

import { initLayout, showLoadError } from "./layout.js";
import { getDomain, getSkillsByDomain, getKitsForDomain, groupFamilies } from "./data.js";
import { skillCard, kitCard } from "./cards.js";
import { iconSvg } from "./icons.js";
import { h } from "./util.js";

const content = document.getElementById("domain-content");
const id = new URLSearchParams(location.search).get("id");

function notFound() {
  initLayout({ title: "Field not found" });
  content.replaceChildren(
    h("h1", {}, "We couldn't find this field"),
    h("p", {}, h("a", { class: "btn btn-primary", href: "/" }, "See all skills"))
  );
}

function render(domain, skills, kits) {
  initLayout({ title: domain.name });
  const count = `${skills.length} ${skills.length === 1 ? "skill" : "skills"}`;
  const families = groupFamilies(skills);
  content.replaceChildren(
    ...[
      h(
        "nav",
        { class: "breadcrumb", "aria-label": "Breadcrumb" },
        h("a", { href: "/" }, "All skills"),
        h("span", { "aria-hidden": "true" }, " › "),
        h("span", {}, domain.name)
      ),
      h(
        "header",
        { class: "skill-header" },
        h("span", { class: "skill-icon", html: iconSvg(domain.icon, 32) }),
        h("div", { class: "skill-header-text" }, h("h1", {}, domain.name), h("p", { class: "lead" }, `${count}, free. Pick the one closest to your work, or one of its specialised versions.`))
      ),
      h(
        "section",
        { class: "skill-section", "aria-labelledby": "skills-title" },
        h("h2", { id: "skills-title", class: "visually-hidden" }, "Skills"),
        skills.length
          ? h("ul", { class: "card-grid" }, families.map(({ skill, children }) => skillCard(skill, domain, children)))
          : h("p", { class: "muted" }, "Skills for this field are coming soon.")
      ),
      kits.length
        ? h(
            "section",
            { class: "skill-section kit-band", "aria-labelledby": "kits-title" },
            h("h2", { id: "kits-title" }, kits.length === 1 ? "Starter kit for this field" : "Starter kits for this field"),
            h("p", { class: "muted" }, "Ready-made rules that set your AI's role, tone and formats for this work. Paste them once into your AI."),
            h("ul", { class: "card-grid" }, kits.map((k) => kitCard(k))),
            h("p", { class: "small" }, h("a", { href: "/kits/" }, "See the kits for everyone too"), ": short answers, your writing style, your formats…")
          )
        : null,
    ].filter(Boolean)
  );
}

if (!id) {
  notFound();
} else {
  try {
    const domain = await getDomain(id);
    if (!domain) notFound();
    else {
      const group = (await getSkillsByDomain()).find((g) => g.domain.id === id);
      render(domain, group?.skills || [], await getKitsForDomain(id));
    }
  } catch (err) {
    initLayout({ title: "Field" });
    showLoadError(content, err);
  }
}
