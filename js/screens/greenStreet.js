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

// ---------- helpers ----------

const cuisineIcon = (name) => CUISINES[name]?.icon ?? "🍽️";

// ---------- scenes: one look per kind of place ----------

const shopScene = (name, icon) => `
  <div class="scene-art">
    <div class="sun"></div><div class="street-tree tree-one"><i></i><i></i><i></i></div>
    <div class="storefront store-orange"><b>SALE</b><span>🏷️</span></div>
    <div class="storefront store-blue"><b>${esc(name)}</b><span>${esc(icon)}</span></div>
    <div class="storefront store-yellow"><b>OPEN</b><span>🛒</span></div>
    <div class="street-sign">SHOP</div>
    <div class="scene-student student-a">🙂</div><div class="scene-student student-b">😄</div>
  </div>`;

const cafeScene = (name, icon) => `
  <div class="scene-art cafe-scene">
    <div class="sun"></div><div class="street-tree tree-one"><i></i><i></i><i></i></div>
    <div class="storefront store-orange"><b>Fresh Pastries</b><span>🧁</span></div>
    <div class="storefront store-blue"><b>${esc(name)}</b><span>${esc(icon)}</span></div>
    <div class="storefront store-yellow"><b>Sip &amp; Chill</b><span>🪴</span></div>
    <div class="street-sign">CAFÉ</div>
    <div class="scene-student student-a">🙂</div><div class="scene-student student-b">😋</div>
  </div>`;

const eatScene = (name, icon) => `
  <div class="scene-art dining-scene">
    <div class="hanging-sign">${esc(name)}</div>
    <div class="food-counter counter-one"><b>MENU</b><span>${esc(icon)}</span></div>
    <div class="food-counter counter-two"><b>OPEN</b><span>🍽️</span></div>
    <div class="dining-table table-one"><i>🍴</i><i>🥤</i></div>
    <div class="dining-table table-two"><i>🍕</i><i>🥗</i></div>
    <div class="dining-student">🙂</div>
  </div>`;

// ---------- home ----------

registerScreen("home", () => `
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
  </main>`);

// ---------- Green Street hub ----------

// Each building has a permanent ID (BL##) from data/ids.js.
const building = (b) => {
  const style = `style="--h:${b.h}px;--c:${b.c};--a:${b.a}"`;
  const inner = `<span>${b.icon}</span><b>${b.label}</b>`;
  return b.screen
    ? `<button id="${b.id}" class="bld go" ${go(b.screen)} ${style} aria-label="${b.label}">${inner}</button>`
    : `<div id="${b.id}" class="bld" ${style}>${inner}</div>`;
};

registerScreen("street", () => page({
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
}));

// ---------- shops and cafes ----------

// Icon comes from the record itself. Button id = btn-GS###.
const placeChoices = (heading, list) =>
  choices(heading, list.map((r) => ({
    attrs: `id="btn-${r.id}" ${go("visit", { id: r.id })}`,
    label: `${esc(r.icon ?? DEFAULT_ICON)} ${esc(r.name)}`,
  })));

registerScreen("shops", () => page({
  title: "Shops",
  eyebrow: "Green Street",
  say: "So many shops! Which one?",
  scene: shopScene("Shops", "🛍️"),
  body: placeChoices("Pick a shop", store.listByCategory("shop")),
}));

registerScreen("cafes", () => page({
  title: "Cafes",
  eyebrow: "Green Street",
  say: "I could use a treat. Which cafe?",
  scene: cafeScene("Cafés", "☕"),
  body: placeChoices("Pick a cafe", store.listByCategory("cafe")),
}));

// ---------- eating: cuisine, then restaurant ----------

// Button id = btn-CU## (from the CUISINES table).
registerScreen("cuisines", () => page({
  title: "Eat Meal",
  eyebrow: "Green Street",
  say: "Yum! What cuisine do you want to try?",
  scene: eatScene("Hungry?", "🍽️"),
  body: choices("Pick a cuisine", store.listCuisines().map((c) => ({
    attrs: `id="btn-${CUISINES[c]?.id ?? esc(c)}" ${go("restaurants", { cuisine: c })}`,
    label: `${cuisineIcon(c)} ${esc(c)}`,
  }))),
}));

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

// ---------- visiting a place ----------

registerScreen("visit", ({ id, cuisine }) => {
  const found = store.getById(id);
  if (!found.ok) {
    return page({
      title: "Oops",
      eyebrow: "Green Street",
      say: found.error,
      scene: shopScene("?", "❓"),
      body: `<div class="adventure-actions"><button id="btn-back-street" class="big" ${go("street")}>Back to Green Street</button></div>`,
    });
  }

  const r = found.record;
  // Shops and cafes may not have a cuisines array.
  const c = cuisine || r.cuisines?.[0] || "";

  // Where the "More ..." button goes, and which scene to draw.
  const kinds = {
    shop: { scene: shopScene, more: go("shops"), moreLabel: "More shops" },
    cafe: { scene: cafeScene, more: go("cafes"), moreLabel: "More cafes" },
    eat:  { scene: eatScene,  more: go("restaurants", { cuisine: c }), moreLabel: "More restaurants" },
  };
  const kind = kinds[r.category];

  // Restaurants use their cuisine's icon; shops and cafes use their own.
  const [icon, message] = r.category === "eat"
    ? [cuisineIcon(c), EAT_MESSAGE]
    : [r.icon ?? DEFAULT_ICON, r.message ?? DEFAULT_MESSAGE];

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

  <div class="adventure-actions">
    <button id="btn-back-street" class="big" ${go("street")}>
      🏙️ Back to Green Street
    </button>

    <button id="btn-restart" data-action="restart">
      ↺ Restart Adventure
    </button>

    <button id="btn-more" ${kind.more}>
      ${kind.moreLabel}
    </button>
  </div>`,
  });
});