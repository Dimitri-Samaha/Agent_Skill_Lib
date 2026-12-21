// Install tutorials. Each one is written once, in /tutorials/<name>/index.html, inside [data-tutorial-steps].
// It is shown in three places ("contexts"):
//   page   = the tutorial's own page
//   skill  = a skill page, before downloading
//   dialog = the download window, right after the download
// Text that fits only some contexts is marked data-show="page", data-show="skill dialog", etc.

const cache = new Map();

/** Load the steps of one tutorial as a fragment ready to insert. context: "skill" or "dialog". */
export async function loadTutorialSteps(tutorialUrl, { skillName, skillId, context }) {
  if (!cache.has(tutorialUrl)) {
    cache.set(
      tutorialUrl,
      fetch(tutorialUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`Tutorial request failed (${res.status})`);
          return res.text();
        })
        .then((html) => new DOMParser().parseFromString(html, "text/html").querySelector("[data-tutorial-steps]"))
        .catch((err) => {
          cache.delete(tutorialUrl);
          throw err;
        })
    );
  }
  const source = await cache.get(tutorialUrl);
  if (!source) throw new Error("Tutorial steps not found");
  const steps = document.importNode(source, true);
  adaptTutorial(steps, { skillName, skillId, context });
  return steps;
}

/** Keep only the text meant for this context, and put the skill's name in. */
export function adaptTutorial(root, { skillName, skillId, context }) {
  for (const el of root.querySelectorAll("[data-show]")) {
    if (el.dataset.show.split(/\s+/).includes(context)) el.removeAttribute("data-show");
    else el.remove();
  }
  if (skillName) {
    for (const el of root.querySelectorAll('[data-fill="skill-name"]')) el.textContent = skillName;
    for (const el of root.querySelectorAll('[data-fill="skill-name-quoted"]')) el.textContent = `“${skillName}”`;
  }
  // The skill's folder name (= its id), for the guides that copy a folder (Claude Code, Codex, Gemini CLI).
  if (skillId) for (const el of root.querySelectorAll('[data-fill="skill-id"]')) el.textContent = skillId;
}

/** Screenshots not added yet show a labelled placeholder instead of a broken image. */
export function enableScreenshotPlaceholders(root = document) {
  for (const img of root.querySelectorAll("figure.shot img")) {
    const swap = () => {
      const ph = document.createElement("div");
      ph.className = "shot-placeholder";
      ph.setAttribute("role", "img");
      ph.setAttribute("aria-label", img.alt);
      ph.innerHTML = `<span>Screenshot coming soon</span><small></small>`;
      ph.querySelector("small").textContent = img.alt;
      img.replaceWith(ph);
    };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap, { once: true });
  }
}
