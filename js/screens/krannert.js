import { registerScreen } from "../lib/router.js";
import { esc, go, page, choices } from "../ui/screenParts.js";
import { bgScene } from "../ui/bgScene.js";

const BUILDING_ID = "Krannert";
const BG = "images/krannert-bg.webp";

const scene = (alt) => bgScene(BG, alt);

const SCENES = [
  {
    screen: "krannert-dance",
    sceneId: "k_dance",
    label: "Dance Show",
    say: "Ooh, a dance show! My little gingerbread feet are already tapping!",
  },
  {
    screen: "krannert-musical",
    sceneId: "k_musical",
    label: "Musical",
    say: "A musical! I'm going to hum these songs for the whole walk home!",
  },
  {
    screen: "krannert-concert",
    sceneId: "k_concert",
    label: "Concert",
    say: "A concert! I'll sit super still and soak up every single note.",
  },
];

registerScreen("krannert", () =>
  page({
    title: "Krannert Center",
    eyebrow: "Cookie's Campus Quest",
    say: "There's so much happening at Krannert tonight! What should we go see?",
    scene: scene("Krannert Center"),
    body: choices(
      "Pick a show",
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
      eyebrow: "Krannert Center",
      say: s.say,
      camPresent: true,
      buildingId: BUILDING_ID,
      sceneId: s.sceneId,
      scene: scene(s.label),
      body: `
        <div class="adventure-actions">
          <button id="btn-back-krannert" data-action="back">Back to Krannert</button>
        </div>
      `,
    }),
  );
}
