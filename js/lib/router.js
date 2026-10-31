// Screen switcher + one click listener for every [data-screen] button.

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
  window.scrollTo(0, 0);
}

// <button data-screen="visit" data-id="GS004"> -> showScreen("visit", { id: "GS004" })
app.addEventListener("click", (event) => {
  const el = event.target.closest("[data-screen]");
  if (!el) return;
  const { screen, ...params } = el.dataset;
  showScreen(screen, params);
});