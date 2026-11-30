import { loadSnapshots, isSceneInCollection } from "../lib/snapshot.js";
/*
 * js/ui/screenParts.js
 *
 * PURPOSE:
 * Contains reusable UI components for all buildings
 * in Cookie's Campus Quest.
 *
 * Other screens can import these functions instead
 * of recreating the same layout and components.
 *
 * Shared components:
 * 1. esc()     - Safely insert text into HTML
 * 2. go()      - Generate navigation attributes
 * 3. cookie()  - Draw the Cookie character
 * 4. page()    - Generate the shared screen layout
 * 5. choices() - Generate a group of choice buttons
 *
 * This file does not register screens or control
 * navigation. Navigation is handled by router.js.
 */


// ==========================================
// 1. ESCAPE HTML
// ==========================================

/*
 * Converts special characters into safe HTML.
 *
 * This prevents text containing characters such
 * as <, >, &, and quotation marks from accidentally
 * interfering with the generated HTML.
 */

export const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]
  );


// ==========================================
// 2. NAVIGATION ATTRIBUTES
// ==========================================

/*
 * Generates data attributes that the router uses
 * to determine which screen to display.
 *
 * Example:
 *
 * go("visit", { id: "GS001" })
 *
 * Produces:
 *
 * data-screen="visit" data-id="GS001"
 *
 * The router reads these attributes when
 * the player clicks a navigation button.
 */

export const go = (screen, params = {}) => {

  // Convert each parameter into a data attribute.
  const attributes = Object.entries(params)
    .map(([key, value]) => {
      return `data-${key}="${esc(value)}"`;
    })
    .join(" ");

  // Return the screen name and its parameters.
  return `data-screen="${esc(screen)}" ${attributes}`;
};


// ==========================================
// 3. COOKIE CHARACTER
// ==========================================

/*
 * Draws the reusable Cookie character using SVG.
 *
 * wow = false:
 * Cookie has a normal smiling expression.
 *
 * wow = true:
 * Cookie has an excited expression.
 *
 * Any building can use this character.
 */

export const cookie = (wow = false) => `
  <svg
    class="cookie-character ${wow ? "wow" : ""}"
    viewBox="0 0 150 170"
    aria-hidden="true"
  >
    <path
      class="cookie-limbs"
      d="
        M45 108 L18 122
        M105 108 L132 122
        M60 146 L54 166
        M90 146 L96 166
      "
    />

    <ellipse
      class="cookie-shape"
      cx="75"
      cy="112"
      rx="34"
      ry="38"
    />

    <ellipse
      class="cookie-shape"
      cx="75"
      cy="52"
      rx="42"
      ry="37"
    />

    <circle cx="62" cy="48" r="4"/>
    <circle cx="88" cy="48" r="4"/>

    <path
      class="cookie-face"
      d="${
        wow
          ? "M65 60 Q75 76 85 60 Z"
          : "M65 62 Q75 72 85 62"
      }"
    />

    <path
      class="cookie-blush"
      d="M46 58 h8 M96 58 h8"
    />

    <circle cx="75" cy="104" r="4"/>
    <circle cx="75" cy="122" r="4"/>
  </svg>
`;


// ==========================================
// 4. SHARED PAGE LAYOUT
// ==========================================

/*
 * Generates the reusable layout for building screens.
 *
 * Parameters:
 *
 * title:
 * The main title of the screen.
 *
 * eyebrow:
 * The smaller heading above the title.
 * Defaults to an empty string so that this layout
 * is not specific to Green Street.
 *
 * scene:
 * HTML containing the building's illustration.
 *
 * say:
 * The message Cookie displays.
 *
 * body:
 * Additional HTML, such as choices or results.
 *
 * wow:
 * Controls Cookie's facial expression.
 *
 * camPresent:
 * Determines whether the camera button appears.
 *
 * buildingId:
 * Identifies the building for the snapshot feature.
 *
 * sceneId:
 * Identifies the scene for the snapshot feature.
 */
const cameraArea = (camPresent, snapshotTaken, buildingId, sceneId) => {
  if (!camPresent) return "";
  if (snapshotTaken) {
    return `
        <span
          id="snapshot-taken"
          class="camera-fab snapshot-taken"
        >
          <b> ✅ Snapshot taken!</b>
        </span>
      `;
  } 
  return `<button
          id="btn-camera"
          class="camera-fab"
          data-action="snapshot"
          data-buildingid="${esc(buildingId)}"
          data-sceneid="${esc(sceneId)}"
          aria-label="Take a snapshot"
        >
          <b>📷</b>
          <span>Snap</span>
        </button>`;
};

export const page = ({
  title,
  eyebrow = "",
  scene,
  say,
  body = "",
  wow = false,
  camPresent = false,
  buildingId = "",
  sceneId = "",
}) => {

  const snapshotTaken = (camPresent && isSceneInCollection(loadSnapshots(), sceneId));
  return `

  <div class="location-page">

    <header class="location-header">

      <button
        id="btn-back"
        class="adventure-nav"
        data-action="back"
      >
        ← Back
      </button>

      <div>
        <span>${esc(eyebrow)}</span>
        <strong>${esc(title)}</strong>
      </div>

      <div></div>

    </header>

    <div class="fab-bar">

      ${cameraArea(camPresent, snapshotTaken, buildingId, sceneId)}

      <button
        id="btn-home"
        class="home-fab"
        data-action="restart"
        aria-label="Return to campus map"
      >
        <b>🏠</b>
        <span>Home</span>
      </button>

    </div>

    ${scene}

    <section class="story-panel">

      <div class="guide-row compact-guide">

        ${cookie(wow)}

        <p class="cookie-speech">
          ${esc(say)}
        </p>

      </div>

      ${body}

    </section>

  </div>
`};


// ==========================================
// 5. SHARED CHOICE BUTTONS
// ==========================================

/*
 * Generates a reusable group of choice buttons.
 *
 * heading:
 * The title above the choices.
 *
 * items:
 * An array of objects containing:
 *
 * - attrs: HTML attributes for the button
 * - label: Content displayed inside the button
 *
 * Example:
 *
 * choices("Where should we go?", [
 *   {
 *     attrs: go("shops"),
 *     label: "Shopping"
 *   },
 *   {
 *     attrs: go("cafes"),
 *     label: "Cafe"
 *   }
 * ]);
 *
 * If there are no items, display an empty message.
 */

export const choices = (heading, items) => `

  <div class="progressive-panel">

    <h2>${esc(heading)}</h2>

    ${
      items.length
        ? `
          <div class="chip-grid">

            ${items
              .map((item) => `
                <button ${item.attrs}>
                  ${item.label}
                </button>
              `)
              .join("")}

          </div>
        `
        : `
          <p class="empty-note">
            Nothing here yet.
            Head back and try another spot!
          </p>
        `
    }

  </div>
`;
