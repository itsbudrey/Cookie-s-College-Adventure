
// Screen switcher: replaces the `screen` state in the old App component.
import { taskPool } from "./data/tasks.js";
import { loadOrCreateTracker, saveTracker } from "./lib/taskStore.js";
import { renderMapScreen, renderBuildingScreen } from "./ui/mapScreen.js";
const app = document.getElementById("app");
const screens = new Map();


export function registerScreen(name, render) {
  screens.set(name, render);
}


export function showScreen(name, params = {}) {
  const render = screens.get(name);
  if (!render) {
    console.error(`Unknown screen: "${name}"`);
    app.innerHTML = `<main class="adventure-shell"><p>Cookie got lost! Unknown screen.</p></main>`;
    return;
  }
  app.innerHTML = render(params);
}

// Temporary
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

const tracker = loadOrCreateTracker(taskPool, 4);
const debug = new URLSearchParams(location.search).has("debug");
let current = { name: "map", params: {} };

function go(name, params = {}) {
  current = { name, params };
  showScreen(name, params);
}

registerScreen("map", () => renderMapScreen({ tracker, debug }));
registerScreen("building", ({ id }) => renderBuildingScreen({ tracker, id }));

app.addEventListener("click", (e) => {
  const building = e.target.closest("[data-building]");
  if (building) return go("building", { id: building.dataset.building });
  if (e.target.closest("[data-action='back']")) return go("map");
  if (e.target.closest("[data-action='toggle-bubble']")) {
    app.querySelector(".map-bubble")?.classList.toggle("is-hidden");
  }
});

go("map");

// TEMPORARY
window.tracker = tracker;
window.refresh = () => { saveTracker(tracker); go(current.name, current.params); };
//showScreen("placeholder");

// TEMPORARY: Step 2 check. Delete in Step 4.
import { greenStreetStore } from "./lib/locationStore.js";
window.store = greenStreetStore; 