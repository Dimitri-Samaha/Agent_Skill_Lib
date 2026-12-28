// Home page: search, then browse by field (one tile per field), the starter kits and the guides.
// With 800+ skills the home page doesn't draw every skill: each field has its own page, and a search
// shows the matching skills, 48 at a time (BRIEF "New work 5" and "6"). Search covers skills and kits.

import { initLayout, showLoadError } from "./layout.js";
import { getCatalog, getSkillsByDomain, getKitGroups, matchesSearch, matchesKitSearch } from "./data.js";
import { skillCard, kitCard, guideCard } from "./cards.js";
import { bindSearch } from "./search.js";
import { iconSvg } from "./icons.js";
import { h } from "./util.js";

initLayout();

const PAGE_SIZE = 48; // skill cards drawn at once in search results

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
let limit = PAGE_SIZE;
let lastQuery = "";

/** One compact tile per field, linking to the field's page. */
function renderFieldNav() {
  fieldNav.replaceChildren(
    h("h2", { class: "field-nav-title" }, "Browse by field"),
    h(
      "ul",
      { class: "field-tiles" },
      groups.map(({ domain, skills }) =>
        h(
          "li",
          {},
          h(
            "a",
            { href: domainUrl(domain) },
            h("span", { class: "field-tile-icon", html: iconSvg(domain.icon, 20) }),
            h("span", { class: "field-tile-name" }, domain.name),
            " ",
            h("span", { class: "field-tile-count" }, plural(skills.length, "skill", "skills"))
          )
        )
      )
    )
  );
}

/** Matching skills grouped by field, only the first `limit` drawn. */
function renderSkills(query, setQuery) {
  const matches = [];
  for (const { domain, skills } of groups) {
    const matching = skills.filter((s) => matchesSearch(s, domain, query));
    if (matching.length) matches.push({ domain, skills: matching });
  }
  const total = matches.reduce((n, g) => n + g.skills.length, 0);

  let left = limit;
  const sections = [];
  for (const { domain, skills } of matches) {
    if (left <= 0) break;
    const drawn = skills.slice(0, left);
    left -= drawn.length;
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
        h("ul", { class: "card-grid" }, drawn.map((s) => skillCard(s, domain)))
      )
    );
  }
  if (total > limit) {
    sections.push(
      h(
        "p",
        { class: "show-more" },
        h(
          "button",
          {
            type: "button",
            class: "btn btn-secondary",
            onclick: () => {
              limit += PAGE_SIZE;
              render(query, setQuery);
            },
          },
          `Show more (${total - limit} left)`
        )
      )
    );
  }
  return { sections, total };
}

/** No search: the kits for everyone and a link to all. Searching: every matching kit. */
function renderKits(query) {
  const all = [...kitGroups.general.map((kit) => ({ kit, domain: null })), ...kitGroups.fields];
  const searching = !!query.trim();
  const list = searching ? all.filter(({ kit, domain }) => matchesKitSearch(kit, domain, query)) : all.filter(({ domain }) => !domain);
  kitsEl.replaceChildren(
    list.length ? h("ul", { class: "card-grid" }, list.map(({ kit, domain }) => kitCard(kit, domain))) : "",
    searching ? "" : h("p", { class: "band-more" }, h("a", { href: "/kits/" }, `See all ${all.length} kits`), ", including one for each field.")
  );
  kitsSection.hidden = list.length === 0;
  return list.length;
}

function render(query, setQuery) {
  if (query !== lastQuery) limit = PAGE_SIZE; // a new search starts from the top
  lastQuery = query;
  const searching = !!query.trim();
  fieldNav.hidden = searching;
  learnSection.hidden = searching;

  const { sections, total } = searching ? renderSkills(query, setQuery) : { sections: [], total: 0 };
  const kitsShown = renderKits(query);

  if (searching && total === 0 && kitsShown === 0) {
    sections.push(
      h(
        "div",
        { class: "empty" },
        h("p", {}, `Nothing matches “${query.trim()}” yet.`),
        h("p", { class: "muted" }, "Try a shorter word, or browse by field."),
        h("button", { type: "button", class: "btn btn-secondary", onclick: () => setQuery("") }, "Show the fields")
      )
    );
  }
  groupsEl.replaceChildren(...sections);
  groupsEl.hidden = !searching;

  const all = groups.reduce((n, g) => n + g.skills.length, 0);
  statusEl.textContent = searching
    ? `${plural(total, "skill", "skills")} and ${plural(kitsShown, "kit", "kits")} found`
    : `${plural(all, "skill", "skills")} in ${plural(groups.length, "field", "fields")}`;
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
