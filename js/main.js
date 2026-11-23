
/*
 * main.js
 *
 * This file starts Cookie's Campus Quest.
 *
 * Responsibilities:
 * 1. Load the game's task tracker.
 * 2. Enable map debugging when requested.
 * 3. Register the campus map and building screens.
 * 4. Load the Green Street screens.
 * 5. Start the game on the campus map.
 *
 * Navigation is handled by lib/router.js.
 */

import { taskPool } from "./data/tasks.js";

import {
  loadOrCreateTracker
} from "./lib/taskStore.js";

import {
  renderMapScreen,
  renderBuildingScreen
} from "./ui/mapScreen.js";

import {
  registerScreen,
  showScreen
} from "./lib/router.js";

// Importing this module registers Green Street's screens.
// We do not need to call a separate setup function.
import "./screens/greenStreet.js";

// Load saved tasks or create a new set of tasks.
const tracker = loadOrCreateTracker(taskPool, 4);

// Add ?debug to the URL to display hotspot boundaries.
// Example: http://127.0.0.1:3000/?debug
const debug = new URLSearchParams(
  window.location.search
).has("debug");

// Register the main campus map.
registerScreen("map", () => {
  return renderMapScreen({ tracker, debug });
});

// Register the generic building screen.
// The router passes the building ID through params.
registerScreen("building", ({ id }) => {
  return renderBuildingScreen({ tracker, id });
});

// Start Cookie's adventure on the campus map.
showScreen("map");



// // Screen switcher: replaces the `screen` state in the old App component.
// import { taskPool } from "./data/tasks.js";
// import { loadOrCreateTracker, saveTracker } from "./lib/taskStore.js";
// import { renderMapScreen, renderBuildingScreen } from "./ui/mapScreen.js";
// const app = document.getElementById("app");
// const screens = new Map();


// export function registerScreen(name, render) {
//   screens.set(name, render);
// }


// export function showScreen(name, params = {}) {
//   const render = screens.get(name);
//   if (!render) {
//     console.error(`Unknown screen: "${name}"`);
//     app.innerHTML = `<main class="adventure-shell"><p>Cookie got lost! Unknown screen.</p></main>`;
//     return;
//   }
//   app.innerHTML = render(params);
// }

// // Temporary
// registerScreen("placeholder", () => `
//   <main class="adventure-shell">
//     <header class="topbar">
//       <div></div>
//       <div class="title-lockup">
//         <span class="eyebrow">Cookie’s Campus Quest</span>
//         <h1>Green Street</h1>
//       </div>
//       <div></div>
//     </header>
//     <p style="text-align:center;font-weight:800">Setup works! Step 1 complete.</p>
//   </main>
// `);

// const tracker = loadOrCreateTracker(taskPool, 4);
// const debug = new URLSearchParams(location.search).has("debug");
// let current = { name: "map", params: {} };

// function go(name, params = {}) {
//   current = { name, params };
//   showScreen(name, params);
// }

// registerScreen("map", () => renderMapScreen({ tracker, debug }));
// registerScreen("building", ({ id }) => renderBuildingScreen({ tracker, id }));

// app.addEventListener("click", (e) => {
//   const building = e.target.closest("[data-building]");
//   if (building) return go("building", { id: building.dataset.building });
//   if (e.target.closest("[data-action='back']")) return go("map");
//   if (e.target.closest("[data-action='toggle-bubble']")) {
//     app.querySelector(".map-bubble")?.classList.toggle("is-hidden");
//   }
// });

// go("map");

// // TEMPORARY
// window.tracker = tracker;
// window.refresh = () => { saveTracker(tracker); go(current.name, current.params); };
// //showScreen("placeholder");

// // TEMPORARY: Step 2 check. Delete in Step 4.
// import { greenStreetStore } from "./lib/locationStore.js";
// window.store = greenStreetStore; 