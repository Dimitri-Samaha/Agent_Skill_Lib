// Home page: search, browse by field, every skill grouped by field, then the starter kits and the guides.
// The search covers skills and kits (CONTRACT.md 3 and 6.3).

import { initLayout, showLoadError } from "./layout.js";
import { getCatalog, getSkillsByDomain, getKitGroups, matchesSearch, matchesKitSearch } from "./data.js";
import { skillCard, kitCard, guideCard } from "./cards.js";
import { bindSearch } from "./search.js";
import { iconSvg } from "./icons.js";
import { h } from "./util.js";

initLayout();

const groupsEl = document.getElementById("skill-groups");
const statusEl = document.getElementById("search-status");
const fieldNav = document.getElementById("field-nav");
const kitsSection = document.getElementById("kits");
const kitsEl = document.getElementById("kit-results");
const learnSection = document.getElementById("learn");

const domainUrl = (domain) => `/domain.html?id=${encodeURIComponent(domain.id)}`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

let groups = [];
let kitGroups = { general: [], fields: [] };

/** Quick links to every field's page, so 150 skills stay easy to browse. */
function renderFieldNav() {
  fieldNav.replaceChildren(
    h("h3", { class: "field-nav-title" }, "Browse by field"),
    h(
      "ul",
      { class: "field-chips" },
      groups.map(({ domain, skills }) =>
        h(
          "li",
          {},
          h(
            "a",
            { href: domainUrl(domain) },
            h("span", { class: "chip-icon", html: iconSvg(domain.icon, 16) }),
            domain.name,
            " ",
            h("span", { class: "chip-count" }, String(skills.length), h("span", { class: "visually-hidden" }, skills.length === 1 ? " skill" : " skills"))
          )
        )
      )
    )
  );
}

function renderSkills(query) {
  let shown = 0;
  const sections = [];
  for (const { domain, skills } of groups) {
    const matching = skills.filter((s) => matchesSearch(s, domain, query));
    if (matching.length === 0) continue;
    shown += matching.length;
    sections.push(
      h(
        "section",
        { class: "domain", "aria-labelledby": `domain-${domain.id}` },
        h(
          "h2",
          { id: `domain-${domain.id}`, class: "domain-title" },
          h("span", { class: "domain-icon", html: iconSvg(domain.icon) }),
          h("a", { href: domainUrl(domain) }, domain.name)
        ),
        h("ul", { class: "card-grid" }, matching.map((s) => skillCard(s, domain)))
      )
    );
  }
  return { sections, shown };
}

/** No search: the kits for everyone and a link to all. Searching: every matching kit. */
function renderKits(query) {
  const all = [...kitGroups.general.map((kit) => ({ kit, domain: null })), ...kitGroups.fields];
  const searching = !!query.trim();
  const list = searching ? all.filter(({ kit, domain }) => matchesKitSearch(kit, domain, query)) : all.filter(({ domain }) => !domain);
  kitsEl.replaceChildren(
    list.length ? h("ul", { class: "card-grid" }, list.map(({ kit, domain }) => kitCard(kit, domain))) : "",
    searching
      ? ""
      : h("p", { class: "band-more" }, h("a", { href: "/kits/" }, `See all ${all.length} kits`), ", including one for each field.")
  );
  kitsSection.hidden = list.length === 0;
  return list.length;
}

function render(query, setQuery) {
  const searching = !!query.trim();
  const { sections, shown } = renderSkills(query);
  const kitsShown = renderKits(query);
  fieldNav.hidden = searching;
  learnSection.hidden = searching;

  if (searching && shown === 0 && kitsShown === 0) {
    sections.push(
      h(
        "div",
        { class: "empty" },
        h("p", {}, `Nothing matches “${query.trim()}” yet.`),
        h("p", { class: "muted" }, "Try a shorter word, or look through all of them."),
        h("button", { type: "button", class: "btn btn-secondary", onclick: () => setQuery("") }, "Show everything")
      )
    );
  }
  groupsEl.replaceChildren(...sections);

  const total = groups.reduce((n, g) => n + g.skills.length, 0);
  statusEl.textContent = searching
    ? `${plural(shown, "skill", "skills")} and ${plural(kitsShown, "kit", "kits")} found`
    : `${plural(total, "skill", "skills")} in ${plural(groups.length, "field", "fields")}`;
}

try {
  const [{ guides }, skillGroups, kits] = await Promise.all([getCatalog(), getSkillsByDomain(), getKitGroups()]);
  groups = skillGroups;
  kitGroups = kits;
  renderFieldNav();
  if (guides.length) {
    document.getElementById("guide-results").replaceChildren(h("ul", { class: "card-grid guide-grid" }, guides.map(guideCard)));
  } else {
    learnSection.remove();
  }
  bindSearch(render);
} catch (err) {
  showLoadError(groupsEl, err);
}
