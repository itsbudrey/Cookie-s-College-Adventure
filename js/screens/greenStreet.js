// Import reusable UI components from the shared UI file.
import {
  esc,
  go,
  cookie,
  page,
  choices
} from "../ui/screenParts.js";

// All Green Street screens: home, street, shops, cafes, cuisines, restaurants, visit.
//
// Data lives elsewhere so this file is only about how things look:
//   - places (GS###, with icon + message for shops/cafes) -> data/greenStreet.js
//   - cuisines, buildings, default text                   -> data/ids.js
//   - lookups                                             -> lib/locationStore.js

import { registerScreen } from "../lib/router.js";
import { greenStreetStore as store } from "../lib/locationStore.js";
import { CUISINES, BUILDINGS, EAT_MESSAGE, DEFAULT_ICON, DEFAULT_MESSAGE, buildingID, CATEGORY_TO_SCENE_ID } from "../data/ids.js";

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

const cuisineIcon = (name) => CUISINES[name]?.icon ?? "🍽️";

// ---------- scenes: one look per kind of place ----------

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

    <div class="food-counter counter-one">
      <b>MENU</b>
      <span>${esc(icon)}</span>
    </div>

    <div class="food-counter counter-two">
      <b>OPEN</b>
      <span>🍽️</span>
    </div>

    <div class="dining-table table-one">
      <i>🍴</i>
      <i>🥤</i>
    </div>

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

/* ==========================================
   SCREEN 1: GREEN STREET
========================================== */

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

/* ==========================================
   PLACE CHOICE HELPER
========================================== */

// Create one button for every shop or cafe.
//
// Each button opens the "visit" screen
// and passes that location's unique ID.
const placeChoices = (heading, list) => {

  const items = list.map((record) => ({
    attrs: `
      id="btn-${esc(record.id)}"
      ${go("visit", { id: record.id })}
    `,
    label: `
      ${esc(record.icon ?? DEFAULT_ICON)}
      ${esc(record.name)}
    `
  }));

  return choices(heading, items);
};

/* ==========================================
   SCREEN 2: SHOPS
========================================== */

registerScreen("shops", () => page({

  title: "Shops",
  eyebrow: "Green Street",
  say: "So many shops! Which one?",

  scene: shopScene("Shops", "🛍️"),

  body: placeChoices(
    "Pick a shop",
    store.listByCategory("shop")
  )

}));

/* ==========================================
   SCREEN 3: CAFES
========================================== */

registerScreen("cafes", () => page({

  title: "Cafes",
  eyebrow: "Green Street",
  say: "I could use a treat. Which cafe?",

  scene: cafeScene("Cafés", "☕"),

  body: placeChoices(
    "Pick a cafe",
    store.listByCategory("cafe")
  )

}));

/* ==========================================
   SCREEN 4: CUISINES
========================================== */

registerScreen("cuisines", () => page({

  title: "Eat Meal",
  eyebrow: "Green Street",
  say: "Yum! What cuisine do you want to try?",

  scene: eatScene("Hungry?", "🍽️"),

  body: choices(
    "Pick a cuisine",

    store.listCuisines().map((cuisine) => ({

      attrs: `
        id="btn-${esc(CUISINES[cuisine]?.id ?? cuisine)}"
        ${go("restaurants", { cuisine })}
      `,

      label: `
        ${cuisineIcon(cuisine)}
        ${esc(cuisine)}
      `

    }))
  )

}));

/* ==========================================
   SCREEN 5: RESTAURANTS
========================================== */

registerScreen("restaurants", ({ cuisine = "" }) => page({

  title: cuisine || "Restaurants",
  eyebrow: "Green Street",
  say: `${cuisine || "Tasty"} food, great choice! Which restaurant?`,
  scene: eatScene(`${cuisine} spots`.trim(), cuisineIcon(cuisine)),
  body: choices("Pick a restaurant", store.listByCuisine(cuisine).map((r) => ({
    attrs: `id="btn-${r.id}" ${go("visit", { id: r.id, cuisine })}`,
    label: esc(r.name),
  }))),
}));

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
      eyebrow: "Green Street",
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

  const r = found.record;
  // Shops and cafes may not have a cuisines array.
  const c = cuisine || r.cuisines?.[0] || "";

  // Where the "More ..." button goes, and which scene to draw.
  const kinds = {

    shop: {
      scene: shopScene,
      moreScreen: "shops",
      moreLabel: "More shops"
    },

    cafe: {
      scene: cafeScene,
      moreScreen: "cafes",
      moreLabel: "More cafes"
    },

    eat: {
      scene: eatScene,
      moreScreen: "restaurants",
      moreLabel: "More restaurants"
    }

  };

  const kind = kinds[record.category];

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
    title: r.name,
    eyebrow: "Green Street",
    say: message,

    wow: true,
    // Enable snapshots only for a valid location.
    camPresent: true,
    buildingId: buildingID,
    sceneId: CATEGORY_TO_SCENE_ID[r.category],
    scene: kind.scene(r.name, icon),
    body: `
  <div id="result-${r.id}" class="result-card">
    <span>Cookie visited</span>
    <h2>${esc(icon)} ${esc(r.name)}</h2>
  </div>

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
    buildingId: buildingID,
    sceneId: CATEGORY_TO_SCENE_ID[record.category],
  });

});
