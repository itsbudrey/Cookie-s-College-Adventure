// ISR Dining Hall screens: the choice page plus three scenes.
// Scene ids must match js/data/tasks.js so the camera can check off the task.

import { registerScreen } from "../lib/router.js";
import { esc, go, page, choices } from "../ui/screenParts.js";

const BUILDING_ID = "ISR"; // must match the id in js/data/buildings.js
const BG = "images/isr-bg.webp"; // Audrey's outdoor ISR picture, the default

// The default picture area: the outdoor ISR image.
const scene = (alt) =>
  `<img src="${esc(BG)}" alt="${esc(alt)}"
        style="display:block;width:100%;height:clamp(240px,45vh,420px);object-fit:cover">`;
// Illustrated Fusion 48 station. The CSS travels with the scene
// so no extra file or index.html change is needed.
const fusionScene = () => `
  <style>
    .isr-scene { position: relative; height: clamp(260px, 45vh, 420px);
      overflow: hidden; background: #efe3cf; }
    .isr-ceiling { position: absolute; inset: 0 0 auto 0; height: 28%;
      background: repeating-linear-gradient(90deg, #c9985a 0 36px, #b98748 36px 40px); }
    .isr-sign { position: absolute; top: 6%; left: 50%; transform: translateX(-50%);
      display: flex; align-items: baseline; gap: 0.3em; padding: 0.4em 1.4em;
      background: #fff; color: #7a5646; border: 4px solid #1d3b53; border-radius: 14px;
      font-weight: 700; font-size: clamp(1.2rem, 4vw, 2.4rem);
      letter-spacing: 0.15em; text-transform: uppercase; white-space: nowrap; }
    .isr-sign small { font-size: 0.6em; border-bottom: 3px solid currentColor; }
    .isr-lamp { position: absolute; top: 26%; width: 80px; height: 40px; background: #d42c2c;
      border: 3px solid #1d3b53; border-radius: 80px 80px 0 0; }
    .isr-lamp-l { left: 8%; }
    .isr-lamp-r { right: 8%; }
    .isr-counter { position: absolute; left: 8%; right: 30%; top: 42%; height: 34%;
      background: #fff; border: 4px solid #1d3b53; border-radius: 8px 8px 0 0; }
    .isr-glass { position: absolute; inset: 0 0 40% 0; background: #cfe6ea;
      border-bottom: 4px solid #1d3b53; }
    .isr-bowls { position: absolute; left: 4%; bottom: 10%; display: flex; gap: 6px; }
    .isr-bowls i { width: 30px; height: 50px; background: #f4f4f4;
      border: 3px solid #1d3b53; border-radius: 6px 6px 12px 12px; }
    .isr-table { position: absolute; left: 20%; right: 6%; bottom: 16%; height: 18px;
      background: #3b3b3b; border: 3px solid #1d3b53; border-radius: 6px; }
    .isr-stool { position: absolute; bottom: 0; width: 40px; height: 46px; background: #d42c2c;
      border: 3px solid #1d3b53; border-radius: 12px 12px 0 0; }
    .isr-stool-1 { left: 28%; }
    .isr-stool-2 { left: 46%; }
    .isr-stool-3 { left: 64%; }
  </style>
  <div class="isr-scene">
    <div class="isr-ceiling"></div>
    <div class="isr-sign">Fusion<small>48</small></div>
    <div class="isr-lamp isr-lamp-l"></div>
    <div class="isr-lamp isr-lamp-r"></div>
    <div class="isr-counter">
      <div class="isr-glass"></div>
      <div class="isr-bowls"><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="isr-table"></div>
    <div class="isr-stool isr-stool-1"></div>
    <div class="isr-stool isr-stool-2"></div>
    <div class="isr-stool isr-stool-3"></div>
  </div>
`;
// Illustrated Saporito station: neon sign, pasta jars, gourds, plates.
const saporitoScene = () => `
  <style>
    .sap-scene { position: relative; height: clamp(260px, 45vh, 420px); overflow: hidden;
      background: repeating-linear-gradient(0deg, transparent 0 22px, rgba(255,255,255,0.06) 22px 24px), #2b2f33; }
    .sap-pipe { position: absolute; top: 0; bottom: 0; width: 14px; background: #f5c518; border: 3px solid #1d3b53; }
    .sap-pipe-l { left: 6%; }
    .sap-pipe-r { right: 6%; }
    .sap-neon { position: absolute; top: 10%; left: 50%; transform: translateX(-50%); text-align: center; white-space: nowrap; }
    .sap-neon b { display: block; font-family: "Caveat", "Brush Script MT", cursive;
      font-size: clamp(2.4rem, 8vw, 4.6rem); line-height: 1; color: #ffe36e;
      text-shadow: 0 0 6px #ffd23a, 0 0 18px #ffb800; }
    .sap-neon small { display: block; margin-top: 0.4em; color: #fff; letter-spacing: 0.3em;
      font-size: clamp(0.7rem, 2vw, 1rem); }
    .sap-row { position: absolute; left: 14%; right: 14%; bottom: calc(22% + 14px);
      display: flex; justify-content: space-around; align-items: flex-end; }
    .sap-row i { width: 44px; height: 56px; background: #f2d79a; border: 3px solid #cfe6ea; border-radius: 8px 8px 6px 6px; }
    .sap-row b { width: 28px; height: 22px; border-radius: 50%; background: #f28a2e; border: 2px solid #1d3b53; }
    .sap-row b:nth-child(4n) { background: #5b9a4a; }
    .sap-shelf { position: absolute; left: 10%; right: 10%; bottom: 22%; height: 14px;
      background: #a8794a; border: 3px solid #1d3b53; border-radius: 4px; }
    .sap-plates { position: absolute; left: 12%; right: 12%; bottom: 0; height: 22%;
      display: flex; justify-content: space-around; align-items: flex-end; }
    .sap-plates i { width: 70px; height: 60%; background: #fff; border: 3px solid #1d3b53; border-radius: 6px 6px 0 0; }
  </style>
  <div class="sap-scene">
    <div class="sap-pipe sap-pipe-l"></div>
    <div class="sap-pipe sap-pipe-r"></div>
    <div class="sap-neon"><b>Saporito</b><small>PIZZA &amp; PASTA</small></div>
    <div class="sap-row"><i></i><b></b><i></i><b></b><i></i><b></b><i></i><b></b></div>
    <div class="sap-shelf"></div>
    <div class="sap-plates"><i></i><i></i><i></i><i></i><i></i></div>
  </div>
`;

// Illustrated Grillworks station: wood wall, tile, pendant lamps, steel counter.
const grillworksScene = () => `
  <style>
    .grill-scene { position: relative; height: clamp(260px, 45vh, 420px); overflow: hidden; background: #d9d3c6; }
    .grill-wall { position: absolute; inset: 0 0 auto 0; height: 42%;
      background: repeating-linear-gradient(90deg, #9b6f45 0 60px, #8a5f39 60px 64px); }
    .grill-tile { position: absolute; left: 50%; right: 0; top: 0; height: 46%;
      background: repeating-linear-gradient(0deg, #1f3550 0 22px, #2c4766 22px 24px); }
    .grill-sign { position: absolute; top: 8%; left: 6%; padding: 0.4em 1.2em;
      background: #2b2f33; color: #fff; border: 4px solid #1d3b53; border-radius: 12px;
      font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
      font-size: clamp(1.1rem, 3.6vw, 2.2rem); }
    .grill-lamp { position: absolute; top: 14%; width: 64px; height: 34px; background: #e8672b;
      border: 3px solid #1d3b53; border-radius: 64px 64px 0 0; }
    .grill-lamp::before { content: ""; position: absolute; left: 50%; bottom: 100%;
      width: 3px; height: 60px; background: #1d3b53; }
    .grill-lamp-1 { left: 46%; }
    .grill-lamp-2 { left: 62%; }
    .grill-lamp-3 { left: 78%; }
    .grill-counter { position: absolute; left: 6%; right: 18%; top: 48%; height: 34%;
      background: #a8794a; border: 4px solid #1d3b53; border-radius: 6px 6px 0 0; }
    .grill-top { position: absolute; left: 0; right: 0; top: 0; height: 30%;
      background: #c9ced3; border-bottom: 4px solid #1d3b53; }
    .grill-food { position: absolute; left: 6%; top: -34px; display: flex; gap: 14px; }
    .grill-food i { width: 46px; height: 28px; border: 3px solid #1d3b53; border-radius: 14px 14px 4px 4px; background: #c0793a; }
    .grill-food i:nth-child(2) { background: #f5c518; }
    .grill-food i:nth-child(3) { background: #7a3b1d; }
  </style>
  <div class="grill-scene">
    <div class="grill-wall"></div>
    <div class="grill-tile"></div>
    <div class="grill-sign">Grillworks</div>
    <div class="grill-lamp grill-lamp-1"></div>
    <div class="grill-lamp grill-lamp-2"></div>
    <div class="grill-lamp grill-lamp-3"></div>
    <div class="grill-counter">
      <div class="grill-top"></div>
      <div class="grill-food"><i></i><i></i><i></i></div>
    </div>
  </div>
`;

// One entry per scene. A scene may set its own art; otherwise it
// uses the outdoor image.
const SCENES = [
  {
    screen: "isr-saporito",
    sceneId: "i_saporito",
    label: "Saporito",
    art: saporitoScene,
    say: "I want to have some pasta and pizza, so I'll head to Saporito!",
  },
  {
    screen: "isr-fusion",
    sceneId: "i_fusion",
    label: "Fusion",
    art: fusionScene,
    say: "I haven't tried ISR's orange chicken and crispy potstickers, so I'll have that today to switch it up!",
  },
  {
    screen: "isr-grillworks",
    sceneId: "i_grillworks",
    label: "Grillworks",
    art: grillworksScene,
    say: "Ah, I feel like playing it safe today. I'll have a burger and fries from Grillworks!",
  },
];

// CHOICE PAGE: three buttons, one per scene.
registerScreen("isr", () =>
  page({
    title: "ISR Dining Hall",
    eyebrow: "Cookie's Campus Quest",
    say: "I'm hungry! Where should we eat at ISR?",
    scene: scene("ISR Dining Hall"),
    body: choices(
      "Pick a spot",
      SCENES.map((s) => ({
        attrs: `id="btn-${s.sceneId}" ${go(s.screen)}`,
        label: esc(s.label),
      })),
    ),
  }),
);

// SCENE SCREENS: registered in a loop, one per entry in SCENES.
for (const s of SCENES) {
  registerScreen(s.screen, () =>
    page({
      title: s.label,
      eyebrow: "ISR Dining Hall",
      say: s.say,
      camPresent: true, // shows the camera button
      buildingId: BUILDING_ID, // tells the camera which building
      sceneId: s.sceneId, // tells the camera which task this checks off
      scene: s.art ? s.art() : scene(s.label), // own art if set, else outdoor image
      body: `
        <div class="adventure-actions">
          <button id="btn-back-isr" data-action="back">Back to ISR</button>
        </div>
      `,
    }),
  );
}
