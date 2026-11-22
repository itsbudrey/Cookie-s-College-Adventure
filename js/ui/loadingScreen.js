export const WALK_MS = 7000;

export function renderLoadingScreen({ label }) {
  // Path is built from this file's location, so it works from any page.
  const cookieUrl = new URL("../../images/cookie.png", import.meta.url).href;

  return `
    <main class="loading-scene" style="--walk-time: ${WALK_MS}ms">
      <div class="loading-sky">
        <div class="loading-walker">
          <p class="loading-bubble">${label}</p>
          <div class="loading-cookie">
            <img class="loading-cookie-img" src="${cookieUrl}" alt="Cookie" />
          </div>
        </div>
      </div>

      <div class="loading-ground">
        <div class="loading-sidewalk">
          <div class="loading-footprints" aria-hidden="true">
            <span class="loading-footprint" style="--i:0"></span>
            <span class="loading-footprint" style="--i:1"></span>
            <span class="loading-footprint" style="--i:2"></span>
            <span class="loading-footprint" style="--i:3"></span>
            <span class="loading-footprint" style="--i:4"></span>
            <span class="loading-footprint" style="--i:5"></span>
            <span class="loading-footprint" style="--i:6"></span>
            <span class="loading-footprint" style="--i:7"></span>
          </div>
        </div>
        <p class="loading-text" role="status">Loading...</p>
      </div>
    </main>
  `;
}