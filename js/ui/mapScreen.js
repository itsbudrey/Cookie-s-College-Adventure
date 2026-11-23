
// export function renderMapScreen({ tracker, debug = false }) {

//   // Create one clickable hotspot for every location
//   // in the buildings data file.
//   const buildingLayers = buildings
//     .map((b) => `
//       <div class="building">

//         <!-- Image appears when this location is hovered -->
//         <img
//           class="map-layer hover-layer"
//           src="${b.hover}"
//           alt=""
//         />

//         <!-- Router handles navigation automatically -->
//         <button
//           type="button"
//           class="hotspot"
//           data-screen="${b.screen}"
//           data-id="${b.id}"
//           aria-label="${b.label}"
//           style="
//             left:${b.box.left}%;
//             top:${b.box.top}%;
//             width:${b.box.width}%;
//             height:${b.box.height}%;
//           "
//         ></button>

//       </div>
//     `)
//     .join("");

//   // Render the entire campus map.
//   return `
//     <main class="map-page">
//       <div class="map-stage ${debug ? "debug" : ""}">

//         <img
//           class="map-layer"
//           src="images/map-bg.webp"
//           alt="Illustrated map of the UIUC campus"
//         />

//         ${buildingLayers}

//         ${renderTaskBar(tracker)}

//         ${renderCookieCorner(tracker)}

//       </div>
//     </main>
//   `;
// }



import { buildings } from "../data/buildings.js";
import { renderCookie } from "./cookie.js";

function renderTaskBar(tracker) {
  const { done, total, fraction } = tracker.getProgress();
  return `
    <div class="map-taskbar">
      <div class="task-progress" role="progressbar"
           aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
        <div class="task-progress-fill" style="width:${Math.round(fraction * 100)}%"></div>
        <span class="task-progress-label">${done} / ${total} snapshots</span>
      </div>
    </div>`;
}

function renderCookieCorner(tracker) {
  const next = tracker.listTasks().find((t) => !t.done);
  const message = next
    ? next.text
    : tracker.isComplete()
      ? "You did it! Cookie is so proud of you!"
      : "Cookie is ready for an adventure!";
  return `
    <div class="cookie-corner">
      <div class="map-bubble">${message}</div>
      <button class="cookie-button" data-action="toggle-bubble"
              aria-label="Show or hide Cookie's task">
        ${renderCookie()}
      </button>
    </div>`;
}

export function renderMapScreen({ tracker, debug = false }) {
  const buildingLayers = buildings
    .map(
      (b) => `
      <div class="building">
        <img class="map-layer hover-layer" src="${b.hover}" alt="" />
        <button class="hotspot" data-screen="${b.screen}" data-id="${b.id}" aria-label="${b.label}"
        style="left:${b.box.left}%;top:${b.box.top}%;width:${b.box.width}%;height:${b.box.height}%">
      </button>
      </div>`,
    )
    .join("");

  return `
    <main class="map-page">
      <div class="map-stage ${debug ? "debug" : ""}">
        <img class="map-layer" src="images/map-bg.webp" alt="Illustrated map of the UIUC campus" />
        ${buildingLayers}
        ${renderTaskBar(tracker)}
        ${renderCookieCorner(tracker)}
      </div>
    </main>`;
}

export function renderBuildingScreen({ tracker, id }) {
  const b = buildings.find((x) => x.id === id);
  if (!b) {
    return `<main class="map-page"><button class="map-back" data-action="back">Back to map</button></main>`;
  }
  return `
    <main class="map-page">
      <div class="map-stage">
        <img class="map-layer" src="${b.bg}" alt="${b.label}" />
        <button class="map-back" data-action="back">← Map</button>
        <h1 class="map-title">${b.label}</h1>
        ${renderTaskBar(tracker)}
        ${renderCookieCorner(tracker)}
      </div>
    </main>`;
}