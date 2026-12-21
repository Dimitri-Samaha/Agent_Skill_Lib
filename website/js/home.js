import { initLayout, showLoadError } from "./layout.js";
import { getSkillsByDomain, matchesSearch } from "./data.js";
import { iconSvg } from "./icons.js";
import { h } from "./util.js";

initLayout();

const groupsEl = document.getElementById("skill-groups");
const statusEl = document.getElementById("search-status");
const input = document.getElementById("search-input");
const form = document.getElementById("search-form");

let groups = [];

function skillCard(skill, domain) {
  return h(
    "li",
    { class: "card skill-card" },
    h("span", { class: "card-icon", html: iconSvg(skill.icon || domain.icon, 22) }),
    h(
      "div",
      {},
      h("h4", {}, h("a", { href: `/skill.html?id=${encodeURIComponent(skill.id)}`, class: "card-link" }, skill.name)),
      h("p", {}, skill.summary)
    )
  );
}

function render(query) {
  const total = groups.reduce((n, g) => n + g.skills.length, 0);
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
          "h3",
          { id: `domain-${domain.id}`, class: "domain-title" },
          h("span", { class: "domain-icon", html: iconSvg(domain.icon) }),
          domain.name
        ),
        h("ul", { class: "card-grid" }, matching.map((s) => skillCard(s, domain)))
      )
    );
  }

  if (query.trim() && shown === 0) {
    sections.push(
      h(
        "div",
        { class: "empty" },
        h("p", {}, `No skill matches “${query.trim()}” yet.`),
        h("p", { class: "muted" }, "Try a shorter word, or look through all of them."),
        h("button", { type: "button", class: "btn btn-secondary", onclick: () => setQuery("") }, "Show all skills")
      )
    );
  }

  groupsEl.replaceChildren(...sections);
  statusEl.textContent = query.trim()
    ? `${shown} ${shown === 1 ? "skill" : "skills"} found`
    : `${total} ${total === 1 ? "skill" : "skills"}`;
}

function setQuery(q) {
  input.value = q;
  update();
  input.focus();
}

function update() {
  const q = input.value;
  const url = new URL(location.href);
  if (q.trim()) url.searchParams.set("q", q);
  else url.searchParams.delete("q");
  history.replaceState(null, "", url);
  render(q);
}

form.addEventListener("submit", (e) => e.preventDefault());
input.addEventListener("input", update);

try {
  groups = await getSkillsByDomain();
  input.value = new URLSearchParams(location.search).get("q") || "";
  render(input.value);
} catch (err) {
  showLoadError(groupsEl, err);
}
