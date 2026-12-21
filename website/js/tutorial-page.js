// For the tutorial pages themselves.
import { initLayout } from "./layout.js";
import { adaptTutorial, enableScreenshotPlaceholders } from "./tutorial.js";

initLayout({ title: document.body.dataset.title });
const steps = document.querySelector("[data-tutorial-steps]");
if (steps) adaptTutorial(steps, { context: "page" });
enableScreenshotPlaceholders();
