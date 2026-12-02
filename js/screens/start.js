// The start screen: the first thing players see.
import { registerScreen } from "../lib/router.js";

registerScreen(
  "start",
  () => `
  <main class="start-scene">
    <div class="start-title-row">
      <img src="images/cookie.png" alt="Cookie sitting" />
      <section class="start-title-card">
        <h1>Cookie's College Adventure</h1>
        <p class="start-tagline">Your UIUC campus adventure starts here!</p>
      </section>
    </div>
    <span class="start-star start-sticker start-star-1" aria-hidden="true"></span>
    <span class="start-star start-sticker start-star-2" aria-hidden="true"></span>
    <div class="start-button-row">
      <button id="start-button" class="start-button" data-screen="map">Start!</button>
    </div>
  </main>
`,
);
