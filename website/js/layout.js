// Shared header and footer, page title and site name, so the name lives only in config.js.

import { config } from "./config.js";
import { getMeta } from "./data.js";
import { h, formatDate } from "./util.js";

const NAV = [
  { href: "/", label: "All skills" },
  { href: "/kits/", label: "Kits" },
  { href: "/learn/", label: "Learn" },
  { href: "/tutorials/", label: "How to install" },
  { href: "/about.html", label: "About" },
];

/** Call once per page. title: the page's own title (omit on the home page). */
export function initLayout({ title } = {}) {
  document.title = title ? `${title} · ${config.siteName}` : `${config.siteName}: ${config.tagline}`;

  const here = location.pathname.replace(/index\.html$/, "");
  const isCurrent = (href) => (href === "/" ? here === "/" || here.startsWith("/skill") || here.startsWith("/domain") : here.startsWith(href));

  const header = h(
    "header",
    { class: "site-header" },
    h("a", { class: "skip-link", href: "#main" }, "Skip to content"),
    h(
      "div",
      { class: "container header-inner" },
      h("a", { class: "brand", href: "/" }, h("span", { class: "brand-mark", "aria-hidden": "true" }, "✦"), config.siteName),
      h(
        "nav",
        { "aria-label": "Main" },
        h(
          "ul",
          { class: "nav-list" },
          NAV.map((item) =>
            h("li", {}, h("a", { href: item.href, "aria-current": isCurrent(item.href) ? "page" : null }, item.label))
          )
        )
      )
    )
  );

  const lastUpdated = h("p", { class: "footer-updated muted small", hidden: true });
  const footer = h(
    "footer",
    { class: "site-footer" },
    h(
      "div",
      { class: "container footer-inner" },
      h(
        "div",
        {},
        h("strong", {}, config.siteName),
        h("p", { class: "muted" }, "Free. No account, no sign-up, nothing collected.")
      ),
      h(
        "div",
        { class: "footer-right" },
        h(
        "nav",
        { "aria-label": "Footer" },
        h(
          "ul",
          { class: "footer-links" },
          [
            ["/kits/", "Kits"],
            ["/learn/", "Learn"],
            ["/tutorials/", "How to install"],
            ["/about.html", "About"],
            ["/contact.html", "Contact"],
            ["/privacy.html", "Privacy"],
          ].map(([href, label]) => h("li", {}, h("a", { href }, label)))
        )
        ),
        // The library's only date, once, under the footer menu (DECISIONS.md 6.22). Filled in below.
        lastUpdated
      )
    )
  );

  document.getElementById("site-header")?.replaceWith(header);
  document.getElementById("site-footer")?.replaceWith(footer);

  for (const el of document.querySelectorAll("[data-site-name]")) el.textContent = config.siteName;

  // From the tiny meta.json (CONTRACT.md 11), never the big catalog. If it can't be loaded, the line stays hidden.
  getMeta()
    .then((meta) => {
      const date = meta?.lastUpdated;
      if (!date) return;
      lastUpdated.textContent = `Last updated ${formatDate(date)}`;
      lastUpdated.hidden = false;
    })
    .catch(() => {});
}

/** Friendly message when the catalog can't be loaded. */
export function showLoadError(container, err) {
  console.error(err);
  container.replaceChildren(
    h(
      "div",
      { class: "notice notice-warn", role: "alert" },
      h("strong", {}, "This couldn't be loaded. "),
      "Please refresh the page. If it keeps happening, try again a little later."
    )
  );
}
