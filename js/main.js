// Screen switcher: replaces the `screen` state in the old App component.

const app = document.getElementById("app");
const screens = new Map();

/** Register a screen: a function that receives params and returns an HTML string. */
export function registerScreen(name, render) {
  screens.set(name, render);
}

/** Show a registered screen, or a friendly message if the name is unknown. */
export function showScreen(name, params = {}) {
  const render = screens.get(name);
  if (!render) {
    console.error(`Unknown screen: "${name}"`);
    app.innerHTML = `<main class="adventure-shell"><p>Cookie got lost! Unknown screen.</p></main>`;
    return;
  }
  app.innerHTML = render(params);
}

// Temporary placeholder so we can verify the project loads (removed in Step 4).
registerScreen("placeholder", () => `
  <main class="adventure-shell">
    <header class="topbar">
      <div></div>
      <div class="title-lockup">
        <span class="eyebrow">Cookie’s Campus Quest</span>
        <h1>Green Street</h1>
      </div>
      <div></div>
    </header>
    <p style="text-align:center;font-weight:800">Setup works! Step 1 complete.</p>
  </main>
`);

showScreen("placeholder");

// TEMPORARY: Step 2 check. Delete in Step 4.
import { greenStreetStore } from "./lib/locationStore.js";
window.store = greenStreetStore; 