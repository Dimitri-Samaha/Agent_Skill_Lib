// For simple pages (About, Contact, Privacy, tutorials list): layout only.
// The page title comes from <body data-title="...">.

import { initLayout } from "./layout.js";
import { config } from "./config.js";
import { h } from "./util.js";

initLayout({ title: document.body.dataset.title });

// Contact page: show the address once one is set in config.js.
const contactSlot = document.getElementById("contact-slot");
if (contactSlot) {
  contactSlot.replaceChildren(
    config.contactEmail
      ? h("p", {}, "Write to us at ", h("a", { href: `mailto:${config.contactEmail}` }, config.contactEmail), ".")
      : h("p", { class: "notice" }, "A contact address is coming soon.")
  );
}
