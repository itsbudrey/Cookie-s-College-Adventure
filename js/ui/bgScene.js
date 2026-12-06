import { esc } from "./screenParts.js";

//this is for backgrounds that don't take up all the space they're meant to
export const bgScene = (src, alt) => `
  <style>
    .location-page:has(.bg-scene) {
      position: relative;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      padding-bottom: 14px;
      background: none;
    }
    .bg-scene {
      position: fixed;
      inset: 0;
      z-index: 0;
      background: #f7edcf;
    }
    .bg-scene img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .location-page:has(.bg-scene) .location-header {
      background: rgba(247, 237, 207, 0.92);
    }
    .location-page:has(.bg-scene) .story-panel {
      margin-top: auto;
      min-height: 0;
    }
  </style>
  <div class="bg-scene">
    <img src="${esc(src)}" alt="${esc(alt)}">
  </div>
`;