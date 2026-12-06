import { registerScreen } from "../lib/router.js";
import { esc, go, page, choices } from "../ui/screenParts.js";
import { bgScene } from "../ui/bgScene.js";

const BUILDING_ID = "Main Library";
const BG = "images/main-library-bg.webp";

const scene = (alt) => bgScene(BG, alt);

const SCENES = [
  {
    screen: "library-friends",
    sceneId: "m_friends",
    label: "Study with Friends",
    say: "Study group time! Snacks on the table and zero procrastinating, I promise!",
  },
  {
    screen: "library-solo",
    sceneId: "m_solo",
    label: "Solo Study",
    say: "Shhh, it's quiet focus mode. Cookie is locked in!",
  },
  {
    screen: "library-tech",
    sceneId: "m_tech",
    label: "Tech Help",
    say: "My laptop is acting up. Good thing the library has tech help!",
  },
];

registerScreen("library", () =>
  page({
    title: "Main Library",
    eyebrow: "Cookie's Campus Quest",
    say: "So many books! What should we do at the library?",
    scene: scene("Main Library"),
    body: choices(
      "Pick a spot",
      SCENES.map((s) => ({
        attrs: `id="btn-${s.sceneId}" ${go(s.screen)}`,
        label: esc(s.label),
      })),
    ),
  }),
);

for (const s of SCENES) {
  registerScreen(s.screen, () =>
    page({
      title: s.label,
      eyebrow: "Main Library",
      say: s.say,
      camPresent: true, 
      buildingId: BUILDING_ID, 
      sceneId: s.sceneId, 
      scene: scene(s.label),
      body: `
        <div class="adventure-actions">
          <button id="btn-back-library" data-action="back">Back to Library</button>
        </div>
      `,
    }),
  );
}