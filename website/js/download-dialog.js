// The Download window: choose the AI, the way you use it and the edition (all pre-selected),
// download exactly one file, then see the install steps for that choice.

import { AI_APPS, EDITIONS, EDITIONS_FREE } from "./config.js";
import { getEditionChoices, getAppChoices, resolveEdition, getTarget, getTutorialUrl, dataUrl, getText } from "./data.js";
import { aiPicker, choiceOption } from "./ai-picker.js";
import { loadTutorialSteps, enableScreenshotPlaceholders } from "./tutorial.js";
import { h, startDownload, fileName, formatSize, copyButton, copyText, isLikelyPhone } from "./util.js";

/**
 * Open the window. preset: { appId, variantId, editionId } chosen earlier on the page (optional);
 * anything missing gets the default (Claude, its first way of using it, Full).
 * onDelivered({ appId, variantId, editionId }) runs after a download, so the page can follow.
 */
export function openDownloadDialog(skill, { preset = {}, onDelivered } = {}) {
  const state = {
    editionId: resolveEdition(skill, preset.editionId || EDITIONS[0].id),
    appId: preset.appId || null,
    variantId: preset.variantId || null,
  };

  const body = h("div", { class: "dialog-body" });
  const dialog = h(
    "dialog",
    { class: "download-dialog", "aria-labelledby": "dialog-title" },
    h("button", { type: "button", class: "dialog-close", "aria-label": "Close", onclick: () => dialog.close() }, "×"),
    body
  );
  dialog.addEventListener("close", () => dialog.remove());
  // A click on the dark area around the window closes it.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  document.body.append(dialog);

  dialog.showModal();
  showChoice();

  // ---------- Step 1: choose (everything pre-selected) ----------
  function showChoice() {
    const submit = h("button", { type: "submit", class: "btn btn-primary btn-large" }, "Download");
    const unavailable = h("p", { class: "notice notice-warn", role: "status", hidden: true }, "This choice isn't available yet.");

    const update = () => {
      const ok = !!getTarget(skill, state.editionId, state.appId, state.variantId);
      submit.disabled = !ok;
      unavailable.hidden = ok;
    };

    const picker = aiPicker({
      choices: getAppChoices(skill, state.editionId),
      value: state,
      onChange: (v) => {
        Object.assign(state, v);
        update();
      },
    });
    Object.assign(state, picker.value);

    // Both editions are always shown; a missing one is deactivated (DECISIONS.md 6.16).
    const editionGroup = h(
      "fieldset",
      { class: "choice-group" },
      h("legend", {}, "Which edition?"),
      h("p", { class: "editions-free" }, EDITIONS_FREE),
      h(
        "div",
        { class: "choice-grid" },
        getEditionChoices(skill).map((e) =>
          choiceOption({ name: "edition", item: e, checked: e.id === state.editionId, tag: e.recommended ? "Recommended" : null, tooltip: e.adds })
        )
      ),
      h("p", { class: "muted small" }, EDITIONS.find((e) => e.adds)?.adds),
      h("p", { class: "muted small" }, "Not sure? Choose Full. You can always come back and download the other one.")
    );
    editionGroup.addEventListener("change", (e) => {
      state.editionId = e.target.value;
      picker.setChoices(getAppChoices(skill, state.editionId));
      Object.assign(state, picker.value);
      update();
    });

    const form = h(
      "form",
      { class: "dialog-form", novalidate: true },
      phoneNotice(),
      picker.el,
      editionGroup,
      unavailable,
      h("div", { class: "dialog-actions" }, submit)
    );
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!submit.disabled) deliver();
    });

    body.replaceChildren(h("h2", { id: "dialog-title", tabindex: "-1" }, `Download “${skill.name}”`), form);
    update();
    // Focus the heading; Tab then goes to the choices.
    body.querySelector("#dialog-title").focus();
  }

  // ---------- Step 2: one download, then the tutorial ----------
  function deliver() {
    const app = AI_APPS.find((a) => a.id === state.appId);
    const target = getTarget(skill, state.editionId, state.appId, state.variantId);
    const tutorialUrl = getTutorialUrl(state.appId, state.variantId);
    if (!app || !target || !target.path) return;

    const url = dataUrl(target.path);
    // "fileName" (CONTRACT.md 12): several ways of using an AI share one file; save it under the right name.
    const name = target.fileName || fileName(target.path);
    startDownload(url, name);

    const parts = [];
    if (target.type === "chatgpt-project") {
      parts.push(downloadStarted(url, name, target.sizeBytes, "It holds the 3 files you need."));
      if (target.instructions) parts.push(textPanel(target.instructions, "Your short text for the Project", "You'll paste it into the Project's instructions (see the steps below). It's also in the zip, in instructions.txt."));
    } else if (target.type === "text") {
      parts.push(downloadStarted(url, name, target.sizeBytes), textPanel(target.path, "Your text", "Copy it, then follow the steps below."));
    } else {
      parts.push(downloadStarted(url, name, target.sizeBytes));
    }

    const steps = h("div", { class: "dialog-tutorial" }, h("p", { class: "muted" }, "Loading the steps…"));
    loadTutorialSteps(tutorialUrl, { skillName: skill.name, skillId: skill.id, context: "dialog" })
      .then((fragment) => {
        steps.replaceChildren(fragment);
        enableScreenshotPlaceholders(steps);
      })
      .catch(() => {
        steps.replaceChildren(
          h("p", {}, "The steps couldn't be loaded here. ", h("a", { href: tutorialUrl, target: "_blank" }, "Open the guide"), ".")
        );
      });

    const title = h(
      "h2",
      { id: "dialog-title", tabindex: "-1" },
      app.id === "universal" ? "Now paste it into your AI" : `Now add it to ${app.name}`
    );

    body.replaceChildren(
      ...[title, phoneNotice()].filter(Boolean),
      ...parts,
      h("h3", { class: "steps-heading" }, "Step by step"),
      steps,
      h(
        "div",
        { class: "dialog-actions dialog-actions-split" },
        h("button", { type: "button", class: "btn btn-secondary", onclick: showChoice }, "← Change my choice"),
        h(
          "span",
          { class: "actions-right" },
          h("a", { href: tutorialUrl, target: "_blank", rel: "noopener" }, "Open this guide in a new tab"),
          h("button", { type: "button", class: "btn btn-primary", onclick: () => dialog.close() }, "Done")
        )
      )
    );
    body.scrollTop = 0;
    title.focus();
    onDelivered?.({ appId: state.appId, variantId: state.variantId, editionId: state.editionId });
  }

  function downloadStarted(url, name, sizeBytes, extra) {
    const size = sizeBytes ? ` (${formatSize(sizeBytes)})` : "";
    return h(
      "div",
      { class: "notice notice-ok", role: "status" },
      h("p", {}, h("strong", {}, "Your download has started: "), `${name}${size}. `, extra || ""),
      h(
        "p",
        { class: "small" },
        "It goes to your Downloads folder. Didn't start? ",
        h("a", { href: url, download: name }, "Download it again"),
        "."
      )
    );
  }

  function textPanel(path, heading, hint) {
    const box = h("textarea", { class: "text-box", readonly: true, rows: "6", "aria-label": heading });
    box.value = "Loading…";
    box.addEventListener("focus", () => box.select());
    const load = getText(path).then((t) => (box.value = t));
    load.catch(() => (box.value = "The text couldn't be loaded here. Please open the downloaded file instead."));
    return h(
      "div",
      { class: "panel" },
      h("h3", {}, heading),
      h("p", { class: "small muted" }, hint),
      box,
      h(
        "div",
        { class: "panel-actions" },
        copyButton(async () => {
          await load.catch(() => {});
          return box.value;
        }, "Copy the text")
      )
    );
  }

  function phoneNotice() {
    if (!isLikelyPhone()) return null;
    return h(
      "div",
      { class: "notice" },
      h("p", {}, h("strong", {}, "You're on a phone or tablet. "), "Adding a skill is done on a computer. You can open this page there later."),
      h(
        "button",
        {
          type: "button",
          class: "btn btn-secondary btn-small",
          onclick: async (e) => {
            const ok = await copyText(`${location.origin}/skill.html?id=${encodeURIComponent(skill.id)}`);
            e.target.textContent = ok ? "Link copied ✓" : "Couldn't copy";
          },
        },
        "Copy the link to this page"
      )
    );
  }
}
