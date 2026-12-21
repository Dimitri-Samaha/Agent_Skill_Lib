// "Learn" page: the list of guides, in catalog order (CONTRACT.md 6.2). Guides are read, not downloaded.

import { initLayout, showLoadError } from "./layout.js";
import { getGuides } from "./data.js";
import { guideCard } from "./cards.js";
import { h } from "./util.js";

initLayout({ title: "Learn" });
const list = document.getElementById("guide-list");

try {
  const guides = await getGuides();
  list.replaceChildren(
    guides.length
      ? h("ul", { class: "card-grid guide-grid" }, guides.map(guideCard))
      : h("p", { class: "muted" }, "The guides are coming soon.")
  );
} catch (err) {
  showLoadError(list, err);
}
