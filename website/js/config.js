// The only place to change site-wide settings.

export const config = {
  // Working name. The final name isn't chosen yet (see QUESTIONS.md).
  siteName: "AI Skills Lib",

  // The headline (RnD/02-build-brief.md 1.2), also used in the home page's browser tab title.
  tagline: "Don't waste your time training your AI. We already did.",

  // Where catalog.json and the skill files live, as a URL path ending in "/".
  // "/dist/" = the real skills, copied into website/dist/ by the build (CONTRACT.md 4b).
  // "/mock-dist/" = fake test skills (one of them has a Full edition), made by tools/make_mock_dist.py.
  dataBaseUrl: "/dist/",

  // Contact address shown on the Contact page. null = "coming soon" (to do later, see QUESTIONS.md).
  contactEmail: null,

  // LOCAL PREVIEW ONLY: until skills carry "featured" (after the owner's tests), preview the 20 candidates
  // from js/featured-preview.js. Must be false, or the list tested, before launch (DECISIONS.md 6.29).
  previewFeatured: true,
};

// "Try it now" (RnD/02-build-brief.md 2.1): each opens in a new tab, after the prompt is copied.
// No logos and no prompt in the address (PLATFORM_COMPARISON.md 5c).
export const TRY_AIS = [
  { name: "ChatGPT", url: "https://chatgpt.com/" },
  { name: "Claude", url: "https://claude.ai/new" },
  { name: "Gemini", url: "https://gemini.google.com/app" },
];

// The AI apps and their ways of using them ("variants"), in the order they are offered.
// The first app and its first variant are the default selection (CONTRACT.md 3, Defaults).
// Ids match "targets" and their "variants" in catalog.json. Each variant has its own tutorial.
export const AI_APPS = [
  {
    id: "claude",
    name: "Claude",
    hint: "By Anthropic",
    variantQuestion: "How do you use Claude?",
    variants: [
      { id: "app", name: "Website and apps", hint: "claude.ai, desktop and phone apps", tutorial: "/tutorials/claude/" },
      { id: "code", name: "Claude Code", hint: "In the terminal or a code editor", tutorial: "/tutorials/claude-code/" },
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    hint: "By OpenAI",
    variantQuestion: "How do you use ChatGPT?",
    variants: [
      { id: "personal", name: "Personal account", hint: "Free, Go, Plus or Pro", tutorial: "/tutorials/chatgpt/" },
      { id: "work", name: "Work or school account", hint: "Business, Enterprise or Edu", tutorial: "/tutorials/chatgpt-work/" },
      { id: "codex", name: "Codex", hint: "ChatGPT desktop app, terminal or code editor", tutorial: "/tutorials/codex/" },
    ],
  },
  {
    id: "gemini",
    name: "Gemini",
    hint: "By Google",
    variantQuestion: "How do you use Gemini?",
    variants: [
      { id: "app", name: "Gemini app", hint: "gemini.google.com and the phone app", tutorial: "/tutorials/gemini/" },
      { id: "chrome", name: "Gemini in Chrome", hint: "In the Chrome browser", tutorial: "/tutorials/gemini-chrome/" },
      { id: "cli", name: "Gemini CLI", hint: "In the terminal", tutorial: "/tutorials/gemini-cli/" },
    ],
  },
  { id: "universal", name: "Other AI", hint: "Any other AI chat. You copy and paste a text.", tutorial: "/tutorials/universal/" },
];

// Editions, in the order they are offered. The first is the default (Full, DECISIONS.md 6.17, CONTRACT.md 8).
// Both are always shown (DECISIONS.md 6.16); one missing from the catalog is shown deactivated.
// Wording decided by the owner (DECISIONS.md 6.11): both are free. Never "paid", "premium", "upgrade" or "economy".
export const EDITIONS = [
  {
    id: "full",
    name: "Full",
    hint: "Everything included: quick commands, expert templates and checklists. Best for most people.",
    // What Full adds inside the skill (CONTRACT.md 7). Shown on hover and under the choice.
    adds: "Full adds quick commands (type “menu” in your AI to see them), a first-time setup, an expert toolkit with templates, a worked example and checklists, and a playbook for your field.",
    recommended: true,
  },
  {
    id: "simple",
    name: "Simple",
    hint: "Lighter version that uses less of the AI's room. Good for free AI plans.",
  },
];

/** Shown next to every edition choice (DECISIONS.md 6.11). */
export const EDITIONS_FREE = "Both editions are free.";

// Shown on hover over a deactivated choice (DECISIONS.md 6.16).
export const NOT_AVAILABLE = "Not available";
