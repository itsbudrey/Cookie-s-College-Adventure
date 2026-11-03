// All Green Street screens: home, street, shops, cafes, cuisines, restaurants, visit.

import { registerScreen } from "../lib/router.js";
import { greenStreetStore as store } from "../lib/locationStore.js";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Builds the data-attributes the router listens for. */
const go = (screen, params = {}) =>
  `data-screen="${screen}" ` + Object.entries(params).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ");

// What Cookie says after visiting each place (keyed by permanent record id).

const PLACES = {
  GS001: ["🎯", "You got food and home essentials!"],
  GS002: ["💊", "You got snacks or medicine!"],
  GS003: ["🧴", "You got Korean skincare!"],
  GS004: ["🏈", "Wow, you got school merch!"],

  GS005: ["🧋", "The boba was amazing!"],
  GS006: ["🍦", "The frozen yogurt was heavenly!"],
  GS007: ["🍵", "The matcha was good!"],
  GS008: ["☕", "The coffee was amazing!"],
  GS009: ["☕", "The coffee was amazing!"],
  GS010: ["☕", "The coffee was amazing!"],
  GS011: ["🍩", "A delicious coffee and donut break!"]
};

const EAT_MESSAGE = "The food was amazing!";
const CUISINE_ICONS = {
  Mexican: "🌮", Italian: "🍝", Indian: "🍛", Thai: "🍜", Korean: "🍲",
  "Middle Eastern": "🥙", Japanese: "🍣", Chinese: "🥡", "Fast Food": "🍔", Vegetarian: "🥗",
};

// ---------- shared pieces ----------

const cookie = (wow) => `
  <svg class="cookie-character ${wow ? "wow" : ""}" viewBox="0 0 150 170" aria-hidden="true">
    <path class="cookie-limbs" d="M45 108 L18 122 M105 108 L132 122 M60 146 L54 166 M90 146 L96 166"/>
    <ellipse class="cookie-shape" cx="75" cy="112" rx="34" ry="38"/>
    <ellipse class="cookie-shape" cx="75" cy="52" rx="42" ry="37"/>
    <circle cx="62" cy="48" r="4"/><circle cx="88" cy="48" r="4"/>
    <path class="cookie-face" d="${wow ? "M65 60 Q75 76 85 60 Z" : "M65 62 Q75 72 85 62"}"/>
    <path class="cookie-blush" d="M46 58 h8 M96 58 h8"/>
    <circle cx="75" cy="104" r="4"/><circle cx="75" cy="122" r="4"/>
  </svg>`;  ``

const page = ({ title, eyebrow = "Green Street", back, scene, say, body = "", wow = false }) => `
  <div class="location-page">
    <header class="location-header">
      <button class="adventure-nav" data-action="back">← Back</button>
      <div><span>${esc(eyebrow)}</span><strong>${esc(title)}</strong></div>
      <div></div>
    </header>
    <button class="home-fab" ${go("home")} aria-label="Home"><b>🏠</b><span>Home</span></button>
    ${scene}
    <section class="story-panel">
      <div class="guide-row compact-guide">${cookie(wow)}<p class="cookie-speech">${esc(say)}</p></div>
      ${body}
    </section>
  </div>`;

const choices = (heading, items) => `
  <div class="progressive-panel">
    <h2>${esc(heading)}</h2>
    ${items.length
      ? `<div class="chip-grid">${items.map((i) => `<button ${i.attrs}>${i.label}</button>`).join("")}</div>`
      : `<p class="empty-note">Nothing here yet. Head back and try another spot!</p>`}
  </div>`;

// ---------- scenes: one look per kind of place ----------

const shopScene = (name, icon) => `
  <div class="scene-art">
    <div class="sun"></div><div class="street-tree tree-one"><i></i><i></i><i></i></div>
    <div class="storefront store-orange"><b>SALE</b><span>🏷️</span></div>
    <div class="storefront store-blue"><b>${esc(name)}</b><span>${icon}</span></div>
    <div class="storefront store-yellow"><b>OPEN</b><span>🛒</span></div>
    <div class="street-sign">SHOP</div>
    <div class="scene-student student-a">🙂</div><div class="scene-student student-b">😄</div>
  </div>`;

const cafeScene = (name, icon) => `
  <div class="scene-art cafe-scene">
    <div class="sun"></div><div class="street-tree tree-one"><i></i><i></i><i></i></div>
    <div class="storefront store-orange"><b>Fresh Pastries</b><span>🧁</span></div>
    <div class="storefront store-blue"><b>${esc(name)}</b><span>${icon}</span></div>
    <div class="storefront store-yellow"><b>Sip &amp; Chill</b><span>🪴</span></div>
    <div class="street-sign">CAFÉ</div>
    <div class="scene-student student-a">🙂</div><div class="scene-student student-b">😋</div>
  </div>`;

const eatScene = (name, icon) => `
  <div class="scene-art dining-scene">
    <div class="hanging-sign">${esc(name)}</div>
    <div class="food-counter counter-one"><b>MENU</b><span>${icon}</span></div>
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
      <button class="big-go" ${go("street")}>🏙️ Go to Green Street</button>
    </section>
  </main>`);

// ---------- Green Street hub ----------

const BUILDINGS = [
  { h: 230, c: "#efc760", a: "#ef7b45", icon: "📚", label: "Books" },
  { h: 300, c: "#dd7141", a: "#4c8da9", icon: "🍜", label: "Eat Meal", screen: "cuisines" },
  { h: 250, c: "#86bdc9", a: "#e76235", icon: "🎮", label: "Arcade" },
  { h: 320, c: "#f3a6b5", a: "#e56f8b", icon: "☕", label: "Cafe", screen: "cafes" },
  { h: 240, c: "#b9dfc8", a: "#ef7b45", icon: "🥐", label: "Bakery" },
  { h: 290, c: "#5b9db8", a: "#e76235", icon: "🛍️", label: "Shop", screen: "shops" },
  { h: 220, c: "#efc760", a: "#4c8da9", icon: "💈", label: "Salon" },
];

const building = (b) => {
  const style = `style="--h:${b.h}px;--c:${b.c};--a:${b.a}"`;
  const inner = `<span>${b.icon}</span><b>${b.label}</b>`;
  return b.screen
    ? `<button class="bld go" ${go(b.screen)} ${style} aria-label="${b.label}">${inner}</button>`
    : `<div class="bld" ${style}>${inner}</div>`;
};

registerScreen("street", () => page({
  title: "Green Street",
  eyebrow: "Cookie’s Campus Quest",
  back: go("home"),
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
      <button class="illustrated-choice" ${go("cuisines")}><span class="choice-icon">🍜</span><strong>Eat Meal</strong><small>Pick a cuisine</small></button>
      <button class="illustrated-choice" ${go("cafes")}><span class="choice-icon">☕</span><strong>Cafe</strong><small>Boba, coffee &amp; treats</small></button>
      <button class="illustrated-choice" ${go("shops")}><span class="choice-icon">🛍️</span><strong>Shop</strong><small>Snacks, skincare &amp; more</small></button>
    </div>`,
}));

// ---------- shops and cafes ----------

const placeChoices = (heading, list) =>
  choices(heading, list.map((r) => ({
    attrs: go("visit", { id: r.id }),
    label: `${PLACES[r.id]?.[0] ?? "📍"} ${esc(r.name)}`,
  })));

registerScreen("shops", () => page({
  title: "Shops",
  back: go("street"),
  say: "So many shops! Which one?",
  scene: shopScene("Shops", "🛍️"),
  body: placeChoices("Pick a shop", store.listByCategory("shop")),
}));

registerScreen("cafes", () => page({
  title: "Cafes",
  back: go("street"),
  say: "I could use a treat. Which cafe?",
  scene: cafeScene("Cafés", "☕"),
  body: placeChoices("Pick a cafe", store.listByCategory("cafe")),
}));

// ---------- eating: cuisine, then restaurant ----------

registerScreen("cuisines", () => page({
  title: "Eat Meal",
  back: go("street"),
  say: "Yum! What cuisine do you want to try?",
  scene: eatScene("Hungry?", "🍽️"),
  body: choices("Pick a cuisine", store.listCuisines().map((c) => ({
    attrs: go("restaurants", { cuisine: c }),
    label: `${CUISINE_ICONS[c] ?? "🍽️"} ${esc(c)}`,
  }))),
}));

registerScreen("restaurants", ({ cuisine = "" }) => page({
  title: cuisine || "Restaurants",
  back: go("cuisines"),
  say: `${cuisine || "Tasty"} food, great choice! Which restaurant?`,
  scene: eatScene(`${cuisine} spots`.trim(), CUISINE_ICONS[cuisine] ?? "🍽️"),
  body: choices("Pick a restaurant", store.listByCuisine(cuisine).map((r) => ({
    attrs: go("visit", { id: r.id, cuisine }),
    label: esc(r.name),
  }))),
}));

// ---------- visiting a place ----------

registerScreen("visit", ({ id, cuisine }) => {
  const found = store.getById(id);
  if (!found.ok) {
    return page({
      title: "Oops", back: go("street"), say: found.error,
      scene: shopScene("?", "❓"),
      body: `<div class="adventure-actions"><button class="big" ${go("street")}>Back to Green Street</button></div>`,
    });
  }

  const r = found.record;
  const c = cuisine || r.cuisines[0];
  const kinds = {
    shop: { scene: shopScene, back: go("shops"), more: "More shops" },
    cafe: { scene: cafeScene, back: go("cafes"), more: "More cafes" },
    eat: { scene: eatScene, back: go("restaurants", { cuisine: c }), more: "More restaurants" },
  };
  const kind = kinds[r.category];
  const [icon, message] = r.category === "eat"
    ? [CUISINE_ICONS[c] ?? "🍽️", EAT_MESSAGE]
    : PLACES[r.id] ?? ["📍", "That was fun!"];

  return page({
    title: r.name,
    back: kind.back,
    say: message,
    wow: true,
    scene: kind.scene(r.name, icon),
    body: `
  <div class="result-card">
    <span>Cookie visited</span>
    <h2>${icon} ${esc(r.name)}</h2>
  </div>

  <div class="adventure-actions">
    <button class="big" ${go("street")}>
      🏙️ Back to Green Street
    </button>

    <button data-action="restart">
      ↺ Restart Adventure
    </button>

    <button ${kind.back}>
      ${kind.more}
    </button>
  </div>`,
  });
});