
/*
 * js/screens/greenStreet.js
 *
 * Green Street adventure screens.
 *
 * IMPORTANT:
 * This file does NOT start the game.
 * js/main.js starts the game on the campus map.
 *
 * This file only registers Green Street screens
 * with the shared router.
 */

import { registerScreen } from "../lib/router.js";
import { greenStreetStore as store } from "../lib/locationStore.js";
import {
  CUISINES,
  BUILDINGS,
  EAT_MESSAGE,
  DEFAULT_ICON,
  DEFAULT_MESSAGE,
} from "../data/ids.js";

import {
  greenStreetStore as store
} from "../lib/locationStore.js";

import {
  CUISINES,
  BUILDINGS,
  EAT_MESSAGE,
  DEFAULT_ICON,
  DEFAULT_MESSAGE, 
  buildingID,
  CATEGORY_TO_SCENE_ID,
} from "../data/ids.js";

/* ==========================================
   HELPER FUNCTIONS
========================================== */

// Escape text before inserting it into HTML.
const esc = (value) =>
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

// Generate navigation attributes for buttons.
//
// Example:
// go("visit", { id: "GS001" })
//
// Produces:
// data-screen="visit" data-id="GS001"
const go = (screen, params = {}) => {
  const attributes = Object.entries(params)
    .map(([key, value]) => {
      return `data-${key}="${esc(value)}"`;
    })
    .join(" ");

  return `data-screen="${esc(screen)}" ${attributes}`;
};


const cookie = (wow = false) => `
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

/* ==========================================
   SHARED PAGE LAYOUT

// Every Green Street screen uses this layout.
//
// Back: returns to the previous screen.
// Home: restarts at the campus map.
//
// Snapshot is left as a visual button until
// the snapshot feature is connected.
const page = ({
  title,
  eyebrow = "Green Street",
  scene,
  say,
  body = "",
  wow = false,
  camPresent = false,

  buildingId = "",
  sceneId = "",
}) => `
  <div class="location-page">
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

/** Builds the data-attributes the router listens for. */
const go = (screen, params = {}) =>
  `data-screen="${screen}" ` +
  Object.entries(params)
    .map(([k, v]) => `data-${k}="${esc(v)}"`)
    .join(" ");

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

// The Back button uses data-action="back" (history lives in the router),
// so pages don't need a "back" setting.
const page = ({
  title,
  eyebrow = "Green Street",
  scene,
  say,
  body = "",
  wow = false,
}) => `
  <div class="location-page">
    <header class="location-header">
      <button id="btn-back" class="adventure-nav" data-action="back">← Back</button>
      <div><span>${esc(eyebrow)}</span><strong>${esc(title)}</strong></div>
      <div></div>

    </header>

    <div class="fab-bar">
      ${camPresent ? `
        <button
          id="btn-camera"
          class="camera-fab"
          data-action="snapshot"
          data-buildingid="${esc(buildingId)}"
        
          data-sceneid="${esc(sceneId)}"
          aria-label="Take a snapshot"
        >
          <b>📷</b>
          <span>Snap</span>
        </button>
      ` : ""}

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
`;

/* ==========================================
   CHOICE BUTTONS
========================================== */

const choices = (heading, items) => `
  <div class="progressive-panel">

    <h2>${esc(heading)}</h2>
    ${
      items.length
        ? `<div class="chip-grid">${items.map((i) => `<button ${i.attrs}>${i.label}</button>`).join("")}</div>`
        : `<p class="empty-note">Nothing here yet. Head back and try another spot!</p>`
    }
  </div>`;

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

/* ==========================================
   SHOP SCENE
========================================== */

const shopScene = (name, icon) => `
  <div class="scene-art">

    <div class="sun"></div>

    <div class="street-tree tree-one">
      <i></i><i></i><i></i>
    </div>

    <div class="storefront store-orange">
      <b>SALE</b>
      <span>🏷️</span>
    </div>

    <div class="storefront store-blue">
      <b>${esc(name)}</b>
      <span>${esc(icon)}</span>
    </div>

    <div class="storefront store-yellow">
      <b>OPEN</b>
      <span>🛒</span>
    </div>

    <div class="street-sign">SHOP</div>

    <div class="scene-student student-a">🙂</div>
    <div class="scene-student student-b">😄</div>

  </div>
`;

/* ==========================================
   CAFE SCENE
========================================== */

const cafeScene = (name, icon) => `
  <div class="scene-art cafe-scene">

    <div class="sun"></div>

    <div class="street-tree tree-one">
      <i></i><i></i><i></i>
    </div>

    <div class="storefront store-orange">
      <b>Fresh Pastries</b>
      <span>🧁</span>
    </div>

    <div class="storefront store-blue">
      <b>${esc(name)}</b>
      <span>${esc(icon)}</span>
    </div>

    <div class="storefront store-yellow">
      <b>Sip &amp; Chill</b>
      <span>🪴</span>
    </div>

    <div class="street-sign">CAFÉ</div>

    <div class="scene-student student-a">🙂</div>
    <div class="scene-student student-b">😋</div>

  </div>
`;

/* ==========================================
   RESTAURANT SCENE
========================================== */

const eatScene = (name, icon) => `
  <div class="scene-art dining-scene">

    <div class="hanging-sign">
      ${esc(name)}
    </div>

registerScreen(
  "home",
  () => `
  <main class="adventure-shell">
    <header class="topbar">
      <div></div>
      <div class="title-lockup"><span class="eyebrow">Cookie’s Campus Quest</span><h1>Where to?</h1></div>
      <div></div>
    </header>
    <section class="home-card">
      ${cookie(false)}
      <p class="cookie-speech">Hi, I’m Cookie! Ready for an adventure?</p>
      <button id="btn-go-street" class="big-go" ${go("street")}>🏙️ Go to Green Street</button>
    </section>
  </main>`,
);

    <div class="dining-table table-two">
      <i>🍕</i>
      <i>🥗</i>
    </div>

    <div class="dining-student">🙂</div>

  </div>
`;

/* ==========================================
   GREEN STREET BUILDINGS
========================================== */

// BUILDINGS comes from js/data/ids.js.
//
// Buildings with a screen are clickable.
// Decorative buildings are not clickable.
const building = (b) => {

  const style = `
    style="
      --h:${b.h}px;
      --c:${b.c};
      --a:${b.a};
    "
  `;

  const inner = `
    <span>${esc(b.icon)}</span>
    <b>${esc(b.label)}</b>
  `;

  if (b.screen) {
    return `
      <button
        id="${esc(b.id)}"
        class="bld go"
        ${go(b.screen)}
        ${style}
        aria-label="${esc(b.label)}"
      >
        ${inner}
      </button>
    `;
  }

  return `
    <div
      id="${esc(b.id)}"
      class="bld"
      ${style}
    >
      ${inner}
    </div>
  `;
};


// IMPORTANT:
// We no longer register a "home" screen here.
//
// The campus map is the home screen.
// Clicking Green Street on the map opens "street".
registerScreen("street", () => page({

  title: "Green Street",

  eyebrow: "Cookie’s Campus Quest",

  say: "Wow, Green Street is so busy! Where should we go?",

  scene: `
    <div class="street-scene">

      <div class="street-inner">

        <span
          class="street-cloud"
          style="left:6%"
        >
          ☁️
        </span>

        <span
          class="street-cloud"
          style="left:44%;top:40px"
        >
          ☁️
        </span>

        <span
          class="street-cloud"
          style="right:5%"
        >
          ☀️
        </span>

        <div class="street-row">
          ${BUILDINGS.map(building).join("")}
        </div>

        <div class="street-people">
          <span>🌳</span>
          <span>🚶‍♀️</span>
          <span>🚲</span>
          <span>🧑‍🎓</span>
          <span>🐕</span>
          <span>🛴</span>
          <span>🌳</span>
        </div>

      </div>

    </div>
  `,

  body: `
    <div class="choice-grid three-up">

      <button
        id="btn-eat"
        class="illustrated-choice"
        ${go("cuisines")}
      >
        <span class="choice-icon">🍜</span>
        <strong>Eat Meal</strong>
        <small>Pick a cuisine</small>
      </button>

      <button
        id="btn-cafe"
        class="illustrated-choice"
        ${go("cafes")}
      >
        <span class="choice-icon">☕</span>
        <strong>Cafe</strong>
        <small>Boba, coffee &amp; treats</small>
      </button>

      <button
        id="btn-shop"
        class="illustrated-choice"
        ${go("shops")}
      >
        <span class="choice-icon">🛍️</span>
        <strong>Shop</strong>
        <small>Snacks, skincare &amp; more</small>
      </button>

    </div>
  `

}));
registerScreen("street", () =>
  page({
    title: "Green Street",
    eyebrow: "Cookie’s Campus Quest",
    say: "Wow, Green Street is so busy! Where should we go?",
    scene: `
    <div class="street-scene"><div class="street-inner">
      <span class="street-cloud" style="left:6%">☁️</span>
      <span class="street-cloud" style="left:44%;top:40px">☁️</span>
      <span class="street-cloud" style="right:5%">☀️</span>
      <div class="street-row">${BUILDINGS.map(building).join("")}</div>
      <div class="street-people"><span>🌳</span><span>🚶‍♀️</span><span>🚲</span><span>🧑‍🎓</span><span>🐕</span><span>🛴</span><span>🌳</span></div>
    </div></div>`,
    body: `
    <div class="choice-grid three-up">
      <button id="btn-eat" class="illustrated-choice" ${go("cuisines")}><span class="choice-icon">🍜</span><strong>Eat Meal</strong><small>Pick a cuisine</small></button>
      <button id="btn-cafe" class="illustrated-choice" ${go("cafes")}><span class="choice-icon">☕</span><strong>Cafe</strong><small>Boba, coffee &amp; treats</small></button>
      <button id="btn-shop" class="illustrated-choice" ${go("shops")}><span class="choice-icon">🛍️</span><strong>Shop</strong><small>Snacks, skincare &amp; more</small></button>
    </div>`,
  }),
);

/* ==========================================
   PLACE CHOICE HELPER
========================================== */


registerScreen("shops", () => page({

  title: "Shops",

  say: "So many shops! Which one?",

  scene: shopScene("Shops", "🛍️"),

  body: placeChoices(
    "Pick a shop",
    store.listByCategory("shop")
  )

}));

/* ==========================================
   SCREEN 3: CAFES

registerScreen("cafes", () => page({

  title: "Cafes",

  say: "I could use a treat. Which cafe?",

  scene: cafeScene("Cafés", "☕"),

  body: placeChoices(
    "Pick a cafe",
    store.listByCategory("cafe")
  )

}));
// Icon comes from the record itself. Button id = btn-GS###.
const placeChoices = (heading, list) =>
  choices(
    heading,
    list.map((r) => ({
      attrs: `id="btn-${r.id}" ${go("visit", { id: r.id })}`,
      label: `${esc(r.icon ?? DEFAULT_ICON)} ${esc(r.name)}`,
    })),
  );

registerScreen("shops", () =>
  page({
    title: "Shops",
    say: "So many shops! Which one?",
    scene: shopScene("Shops", "🛍️"),
    body: placeChoices("Pick a shop", store.listByCategory("shop")),
  }),
);

registerScreen("cafes", () =>
  page({
    title: "Cafes",
    say: "I could use a treat. Which cafe?",
    scene: cafeScene("Cafés", "☕"),
    body: placeChoices("Pick a cafe", store.listByCategory("cafe")),
  }),
);

/* ==========================================
   SCREEN 4: CUISINES
========================================== */


registerScreen("restaurants", ({ cuisine = "" }) => page({

  title: cuisine || "Restaurants",

  say: `${
    cuisine || "Tasty"
  } food, great choice! Which restaurant?`,

  scene: eatScene(
    `${cuisine} spots`.trim(),
    cuisineIcon(cuisine)
  ),

  body: choices(
    "Pick a restaurant",

    store.listByCuisine(cuisine).map((record) => ({

      attrs: `
        id="btn-${esc(record.id)}"
        ${go("visit", {
          id: record.id,
          cuisine
        })}
      `,

      label: esc(record.name)

    }))
  )

}));
// Button id = btn-CU## (from the CUISINES table).
registerScreen("cuisines", () =>
  page({
    title: "Eat Meal",
    say: "Yum! What cuisine do you want to try?",
    scene: eatScene("Hungry?", "🍽️"),
    body: choices(
      "Pick a cuisine",
      store.listCuisines().map((c) => ({
        attrs: `id="btn-${CUISINES[c]?.id ?? esc(c)}" ${go("restaurants", { cuisine: c })}`,
        label: `${cuisineIcon(c)} ${esc(c)}`,
      })),
    ),
  }),
);

registerScreen("restaurants", ({ cuisine = "" }) =>
  page({
    title: cuisine || "Restaurants",
    say: `${cuisine || "Tasty"} food, great choice! Which restaurant?`,
    scene: eatScene(`${cuisine} spots`.trim(), cuisineIcon(cuisine)),
    body: choices(
      "Pick a restaurant",
      store.listByCuisine(cuisine).map((r) => ({
        attrs: `id="btn-${r.id}" ${go("visit", { id: r.id, cuisine })}`,
        label: esc(r.name),
      })),
    ),
  }),
);

/* ==========================================
   SCREEN 6: VISIT / RESULT
========================================== */

registerScreen("visit", ({ id, cuisine = "" }) => {

  // Find the location using its GS### ID.
  const found = store.getById(id);

  // Handle an invalid location ID.
  if (!found.ok) {

    return page({

      title: "Oops",

      say: found.error,

      scene: shopScene("?", "❓"),

      body: `
        <div class="adventure-actions">

          <button
            id="btn-back-street"
            class="big"
            ${go("street")}
          >
            🏙️ Back to Green Street
          </button>

        </div>
      `,
    });
  }

  // Get the selected location.
  const record = found.record;

  /*
   * FIX:
   *
   * Only restaurants have cuisines.
   * Shops and cafes might not.
   *
   * Optional chaining prevents a crash.
   */
  const selectedCuisine =
    cuisine || record.cuisines?.[0] || "";

  /*
   * Choose the correct illustration and
   * "More" destination for each category.
   */
  const kinds = {
    shop: { scene: shopScene, more: go("shops"), moreLabel: "More shops" },
    cafe: { scene: cafeScene, more: go("cafes"), moreLabel: "More cafes" },
    eat: {
      scene: eatScene,
      more: go("restaurants", { cuisine: c }),
      moreLabel: "More restaurants",
    },
  };

  // Restaurants use their cuisine's icon; shops and cafes use their own.
  const [icon, message] =
    r.category === "eat"
      ? [cuisineIcon(c), EAT_MESSAGE]
      : [r.icon ?? DEFAULT_ICON, r.message ?? DEFAULT_MESSAGE];

  // Handle unexpected category data safely.
  if (!kind) {

    return page({

      title: "Oops",

      say: "Cookie couldn't recognize this location.",

      scene: shopScene("?", "❓"),

      body: `
        <button data-action="restart">
          Return to Campus Map
        </button>
      `

    });
  }

  /*
   * Restaurants use their cuisine icon.
   * Shops and cafes use their own icon.
   */
  const [icon, message] =
    record.category === "eat"

      ? [
          cuisineIcon(selectedCuisine),
          EAT_MESSAGE
        ]

      : [
          record.icon ?? DEFAULT_ICON,
          record.message ?? DEFAULT_MESSAGE
        ];

  /*
   * A "More" button normally returns to
   * the previous choice screen.
   *
   * If the user arrived directly at a result
   * screen, the router's Back button may have
   * no earlier choice screen to return to.
   *
   * In normal map navigation, Back works.
   */
  return page({

    title: record.name,

    say: message,

    wow: true,

    scene: kind.scene(record.name, icon),

    body: `

      <div
        id="result-${esc(record.id)}"
        class="result-card"
      >

        <span>Cookie visited</span>

        <h2>
          ${esc(icon)}
          ${esc(record.name)}
        </h2>

      </div>

      <div class="adventure-actions">

        <button
          id="btn-back-street"
          class="big"
          ${go("street")}
        >
          🏙️ Back to Green Street
        </button>

        <button
          id="btn-restart"
          data-action="restart"
        >
          ↺ Restart Adventure
        </button>

        <button
          id="btn-more"
          data-action="back"
        >
          ${esc(kind.moreLabel)}
        </button>

      </div>
    `, 
    camPresent: true,
    buildingid: buildingID,
    sceneid: CATEGORY_TO_SCENE_ID[record.category],
  });
});
