// "Which AI do you use?" then "How do you use it?" (its ways of using it, the variants).
// Used by the download window and by the tutorials section of the skill page.
// Every choice is always listed; one missing from the catalog is deactivated with a "Not available"
// hover message, and something is always selected (DECISIONS.md 6.16-6.18).

import { NOT_AVAILABLE } from "./config.js";
import { resolveAppChoice } from "./data.js";
import { h } from "./util.js";

let pickerCount = 0;

/**
 * choices: from getAppChoices(). value: { appId, variantId } wished for (resolved to a valid choice).
 * style: "cards" (big, with hints) or "pills" (compact). onChange({ appId, variantId }) runs on user changes.
 * Returns { el, value, setValue(value), setChoices(choices) }.
 */
export function aiPicker({ choices, value = {}, style = "cards", legend = "Which AI do you use?", onChange }) {
  const name = `ai-${++pickerCount}`;
  let state = resolveAppChoice(choices, value);

  const appGroup = h("fieldset", { class: "choice-group" });
  const variantGroup = h("fieldset", { class: "choice-group choice-group-sub" });
  const el = h("div", { class: "ai-picker" }, appGroup, variantGroup);
  const gridClass = style === "pills" ? "pill-row" : "choice-grid";

  function renderApps() {
    appGroup.replaceChildren(
      h("legend", {}, legend),
      h(
        "div",
        { class: gridClass },
        choices.map((app) => choiceOption({ name, item: app, style, checked: app.id === state.appId }))
      )
    );
  }

  function renderVariants() {
    const app = choices.find((a) => a.id === state.appId);
    const variants = app?.variants || [];
    variantGroup.hidden = variants.length < 2;
    variantGroup.replaceChildren(
      ...(variants.length < 2
        ? []
        : [
            h("legend", {}, app.variantQuestion),
            h(
              "div",
              { class: `${gridClass} ${style === "pills" ? "" : "choice-grid-3"}` },
              variants.map((v) =>
                choiceOption({ name: `${name}-variant`, item: v, style, checked: v.id === state.variantId, pillHint: true })
              )
            ),
          ])
    );
  }

  el.addEventListener("change", (e) => {
    if (e.target.name === name) {
      // A new AI: its first available way of using it is selected (CONTRACT.md 2).
      state = resolveAppChoice(choices, { appId: e.target.value, variantId: null });
      renderVariants();
    } else if (e.target.name === `${name}-variant`) {
      state = { ...state, variantId: e.target.value };
    } else {
      return;
    }
    onChange?.({ ...state });
  });

  renderApps();
  renderVariants();

  return {
    el,
    get value() {
      return { ...state };
    },
    /** Select a choice from outside (e.g. after a download). Calls onChange. */
    setValue(v) {
      state = resolveAppChoice(choices, v);
      renderApps();
      renderVariants();
      onChange?.({ ...state });
    },
    /** New availability (e.g. another edition was chosen). Keeps the choice if still available. */
    setChoices(newChoices) {
      const before = `${state.appId}/${state.variantId}`;
      choices = newChoices;
      state = resolveAppChoice(choices, state);
      renderApps();
      renderVariants();
      if (`${state.appId}/${state.variantId}` !== before) onChange?.({ ...state });
    },
  };
}

/**
 * One radio choice, as a card or a pill. item: { id, name, hint, available }.
 * Unavailable items are deactivated and say "Not available" on hover (and to screen readers).
 */
/** tooltip: shown on hover when the choice is available (a deactivated one always says "Not available"). */
export function choiceOption({ name, item, style = "cards", checked = false, pillHint = false, tag = null, tooltip = null }) {
  const unavailable = item.available === false;
  const input = h("input", { type: "radio", name, value: item.id, checked: checked && !unavailable, disabled: unavailable });
  const srNote = unavailable ? h("span", { class: "visually-hidden" }, ` (${NOT_AVAILABLE})`) : null;
  const labelAttrs = {
    class: `${style === "pills" ? "pill" : "choice-card"}${unavailable ? " is-unavailable" : ""}${!unavailable && tooltip ? " has-long-tooltip" : ""}`,
    "data-tooltip": unavailable ? NOT_AVAILABLE : tooltip,
  };

  if (style === "pills") {
    return h("label", labelAttrs, input, h("span", {}, item.name, pillHint && item.hint ? h("small", {}, item.hint) : null, srNote));
  }
  return h(
    "label",
    labelAttrs,
    input,
    h(
      "span",
      { class: "choice-text" },
      h("span", { class: "choice-title" }, item.name, tag ? h("span", { class: "tag" }, tag) : null),
      item.hint ? h("span", { class: "choice-hint" }, item.hint) : null,
      srNote
    )
  );
}
