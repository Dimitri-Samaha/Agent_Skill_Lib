// "Try it now" (RnD/02-build-brief.md 2.1, CONTRACT.md 12): the visitor's request goes into the skill's
// try template, they copy it, then open their AI. Two separate steps: opening a tab can cancel a copy.
//
// bindTryBox(section) adds the behaviour to existing markup ([data-try], see tryBox() below for its shape),
// so the same code works for pages built here and for pages generated as finished HTML.
// What the visitor types stays in this page: never sent, stored or put in the address.

import { TRY_AIS } from "./config.js";
import { h, copyText } from "./util.js";

const PLACEHOLDER = "Describe what you need, in your own words";

/** The markup, for pages built in the browser. try: { template, requests }. */
export function tryBox(tryData) {
  const requests = tryData?.requests || [];
  return h(
    "section",
    { class: "try", id: "try", "aria-labelledby": "try-title", "data-try": true, "data-template": tryData.template },
    h("h2", { id: "try-title" }, "Try it now"),
    h("p", { class: "try-sub" }, "Nothing to install. Works on your phone."),
    h("label", { for: "try-request" }, "What do you need?"),
    h("textarea", { id: "try-request", rows: 3, placeholder: PLACEHOLDER }, requests[0] || ""),
    h("button", { type: "button", class: "btn btn-primary btn-large", "data-try-copy": true }, "Copy my prompt"),
    h("p", { class: "visually-hidden", role: "status", "data-try-live": true }),
    h(
      "div",
      { class: "try-after", "data-try-after": true, hidden: true },
      h("p", { "data-try-message": true }),
      h(
        "div",
        { class: "try-ais" },
        TRY_AIS.map((ai) => h("a", { class: "btn btn-secondary", href: ai.url, target: "_blank", rel: "noopener" }, `Open ${ai.name}`))
      ),
      h("p", { class: "small muted" }, "Another AI works too. Liked the answer? ", h("a", { href: "#keep" }, "Keep this skill"), " so you never have to paste it again.")
    ),
    requests.length
      ? h(
          "div",
          { class: "try-examples" },
          h("p", { class: "small muted", id: "try-examples-label" }, "Or tap an example:"),
          h(
            "ul",
            { "aria-labelledby": "try-examples-label" },
            requests.map((r) => h("li", {}, h("button", { type: "button", class: "try-example", "data-request": r }, r)))
          )
        )
      : null,
    h("details", { class: "try-full" }, h("summary", {}, "See exactly what you're copying"), h("pre", { "data-try-preview": true }))
  );
}

/** Behaviour. Safe to call once per [data-try] section. */
export function bindTryBox(box) {
  const template = box.dataset.template || "{request}";
  const input = box.querySelector("textarea");
  const after = box.querySelector("[data-try-after]");
  const message = box.querySelector("[data-try-message]");
  const live = box.querySelector("[data-try-live]");
  const preview = box.querySelector("[data-try-preview]");
  const details = box.querySelector("details");

  // Plain text only: split/join, never HTML (the preview uses textContent).
  const prompt = () => template.split("{request}").join(input.value.trim());

  function refresh() {
    preview.textContent = prompt();
    after.hidden = true; // what was copied is out of date now
    live.textContent = "";
  }

  input.addEventListener("input", refresh);
  for (const button of box.querySelectorAll("[data-request]")) {
    button.addEventListener("click", () => {
      input.value = button.dataset.request;
      refresh();
      input.focus();
    });
  }

  box.querySelector("[data-try-copy]").addEventListener("click", async () => {
    if (!input.value.trim()) {
      input.focus(); // nothing to copy yet
      return;
    }
    const ok = await copyText(prompt());
    message.replaceChildren(
      ...(ok
        ? [h("strong", {}, "Copied."), " Open your AI, paste it and press send."]
        : ["Your browser didn't allow copying. The full text is below: select it and copy it yourself."])
    );
    after.hidden = false;
    live.textContent = ok ? "Copied. Open your AI, paste it and press send." : "Copying didn't work. The full text is shown below.";
    if (!ok) {
      details.open = true;
      selectText(preview);
    }
  });

  refresh();
}

function selectText(el) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const selection = getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

/** Bind every try box already in the page (generated pages). */
export function bindAllTryBoxes(root = document) {
  for (const box of root.querySelectorAll("[data-try]")) bindTryBox(box);
}
