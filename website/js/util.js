// Small helpers shared by the pages.

/** Create an element: h("a", { href: "/", class: "x" }, "text", childNode) */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "class") el.className = value;
    else if (key === "html") el.innerHTML = value;
    else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2), value);
    else if (value === true) el.setAttribute(key, "");
    else el.setAttribute(key, value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

export function formatSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(isoDate) {
  // "2026-12-21" alone would be read as UTC midnight and could show the day before: read it as a local date.
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate));
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }); // "21 December 2026"
}

export function fileName(path) {
  return String(path).split("/").pop();
}

/** Start a file download without leaving the page. name: the file name to save as (catalog "fileName"). */
export function startDownload(url, name = fileName(url)) {
  const a = h("a", { href: url, download: name, hidden: true });
  document.body.append(a);
  a.click();
  a.remove();
}

/** Copy text, with a fallback for browsers that block the clipboard API. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = h("textarea", { readonly: true, class: "visually-hidden" });
    area.value = text;
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

/** A "Copy" button that shows "Copied!" for a moment. getText may return a promise. */
export function copyButton(getText, label = "Copy") {
  const btn = h("button", { type: "button", class: "btn btn-primary" }, label);
  const status = h("span", { class: "copy-status", role: "status", "aria-live": "polite" });
  btn.addEventListener("click", async () => {
    const ok = await copyText(await getText());
    // On success the button itself says "Copied ✓"; the status line is then for screen readers only.
    status.className = ok ? "visually-hidden" : "copy-status";
    status.textContent = ok ? "Copied!" : "Couldn't copy. Select the text and copy it by hand.";
    btn.textContent = ok ? "Copied ✓" : label;
    setTimeout(() => {
      btn.textContent = label;
      status.textContent = "";
    }, 2500);
  });
  return h("span", { class: "copy-wrap" }, btn, status);
}

/** True on phones and tablets, where installing a skill isn't possible yet. */
export function isLikelyPhone() {
  return window.matchMedia("(pointer: coarse)").matches && window.matchMedia("(max-width: 900px)").matches;
}
