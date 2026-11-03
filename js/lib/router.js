// Screen switcher with history (Back), Restart, and Screen IDs.

const app = document.getElementById("app");
const screens = new Map();
const history = []; // every screen the player has visited: [{ name, params }]

// Screen IDs from your brief. Add new screens here so IDs never get reused.
const SCREEN_IDS = {
  home: "000",
  street: "001",      // "What do you want to do on Green Street?"
  cuisines: "002",
  shops: "003",
  cafes: "004",
};
// One screen ID per cuisine (brief: 005-011). Add more as you add cuisines.
const CUISINE_SCREEN_IDS = {
  Italian: "005",
  Mexican: "006",
  Indian: "007",
  Thai: "008",
  Korean: "009",
  "Middle Eastern": "010",
  Japanese: "011",
  Chinese: "012"
};

/** Returns the Screen ID for a screen + params. Result screens are tied to the record ID. */
export function getScreenId(name, params = {}) {
  if (name === "restaurants") return CUISINE_SCREEN_IDS[params.cuisine] ?? "restaurants-other";
  if (name === "visit") return `result_${params.id}`; // e.g. result_GS004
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
  if (push) history.push({ name, params });
  app.dataset.screenId = getScreenId(name, params); // visible in dev tools for debugging
  app.innerHTML = render(params);
  window.scrollTo(0, 0);
}

export function goBack() {
  if (history.length <= 1) {
    restart();
    return;
  }

  history.pop();

  const previous = history.at(-1);

  showScreen(previous.name, previous.params, {
    push: false
  });
}

export function restart() {
  history.length = 0;
  showScreen("home");
}

/** The player's path so far, e.g. for the scrapbook. */
export const getPath = () => history.map((h) => getScreenId(h.name, h.params));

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