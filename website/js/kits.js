// Kits page: browse and search every kit (CONTRACT.md 6.3). Kits for everyone first, then one per field.

import { initLayout, showLoadError } from "./layout.js";
import { getKitGroups, matchesKitSearch } from "./data.js";
import { kitCard } from "./cards.js";
import { bindSearch } from "./search.js";
import { h } from "./util.js";

initLayout({ title: "Starter kits" });

const groupsEl = document.getElementById("kit-groups");
const statusEl = document.getElementById("search-status");
let groups = null;

function section(id, title, intro, cards) {
  return h(
    "section",
    { class: "kit-group", "aria-labelledby": id },
    h("h2", { id }, title),
    intro ? h("p", { class: "muted" }, intro) : null,
    h("ul", { class: "card-grid" }, cards)
  );
}

function render(query, setQuery) {
  const general = groups.general.filter((k) => matchesKitSearch(k, null, query));
  const fields = groups.fields.filter(({ kit, domain }) => matchesKitSearch(kit, domain, query));
  const shown = general.length + fields.length;
  const total = groups.general.length + groups.fields.length;

  const sections = [];
  if (general.length)
    sections.push(
      section("kits-general", "For everyone", "Pick one or combine a few: how you write, how long answers are, your formats, your language.", general.map((k) => kitCard(k)))
    );
  if (fields.length)
    sections.push(
      section("kits-fields", "For your field", "One kit per field, with the role, tone and formats that suit the work.", fields.map(({ kit, domain }) => kitCard(kit, domain)))
    );
  if (query.trim() && shown === 0)
    sections.push(
      h(
        "div",
        { class: "empty" },
        h("p", {}, `No kit matches “${query.trim()}” yet.`),
        h("p", { class: "muted" }, "Try a shorter word, or look through all of them."),
        h("button", { type: "button", class: "btn btn-secondary", onclick: () => setQuery("") }, "Show all kits")
      )
    );

  groupsEl.replaceChildren(...sections);
  statusEl.textContent = query.trim() ? `${shown} ${shown === 1 ? "kit" : "kits"} found` : `${total} kits`;
}

try {
  groups = await getKitGroups();
  bindSearch(render);
} catch (err) {
  showLoadError(groupsEl, err);
}
