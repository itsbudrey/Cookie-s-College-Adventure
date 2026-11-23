// Screen switcher with history (Back), Restart, and Screen IDs.
// Screen ID values live in data/ids.js so there is one source of truth.

import { SCREEN_IDS, CUISINES } from "../data/ids.js";

const app = document.getElementById("app");
const screens = new Map();
const navStack = []; // every screen the player has visited: [{ name, params }]

/** Returns the Screen ID for a screen + params. Result screens are tied to the record ID. */
export function getScreenId(name, params = {}) {
  if (name === "restaurants")
    return CUISINES[params.cuisine]?.screenId ?? "SC_RESTAURANTS_OTHER";
  if (name === "visit") return `SC_RESULT_${params.id}`; // e.g. SC_RESULT_GS004
  return SCREEN_IDS[name] ?? name;
}

export function registerScreen(name, render) {
  screens.set(name, render);
}

export function showScreen(name, params = {}, { push = true } = {}) {
  const render = screens.get(name);
  if (!render) {
    console.error(`Unknown screen: "${name}"`);
    app.innerHTML = `<main class="adventure-shell"><p>Cookie got lost! Unknown screen.</p></main>`;
    return;
  }
  if (push) navStack.push({ name, params });
  app.dataset.screenId = getScreenId(name, params); // visible in dev tools for debugging
  app.innerHTML = render(params);
  window.scrollTo(0, 0);
}

export function goBack() {
  if (navStack.length <= 1) {
    restart();
    return;
  }
  navStack.pop();
  const previous = navStack.at(-1);
  showScreen(previous.name, previous.params, { push: false });
}

export function restart() {
  navStack.length = 0;
  showScreen("home");
}

/** The player's path so far, e.g. for the scrapbook. */
export const getPath = () => navStack.map((h) => getScreenId(h.name, h.params));

app.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  if (action) {
    if (action.dataset.action === "back") goBack();
    if (action.dataset.action === "restart") restart();
    return;
  }
  const el = event.target.closest("[data-screen]");
  if (!el) return;
  const { screen, ...params } = el.dataset;
  showScreen(screen, params);
});
