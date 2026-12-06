export const WALK_MS = 2500;

export function renderLoadingScreen({ label = "somewhere new" }) {
  // Path is built from this file's location, so it works from any page.
  const cookieUrl = new URL("../../images/cookie.png", import.meta.url).href;

  return `
    <main class="loading-scene" style="--walk-time: ${WALK_MS}ms">
      <div class="loading-sky">
        <span class="loading-cloud" style="top: 12%; --scale: 1.3; --d: 80s; --delay: -10s; --rest: 12%"></span>
        <span class="loading-cloud" style="top: 28%; --scale: 0.9; --d: 60s; --delay: -40s; --rest: 55%"></span>
        <span class="loading-cloud" style="top: 6%; --scale: 0.7; --d: 95s; --delay: -65s; --rest: 78%"></span>

        <svg class="loading-skyline" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <pattern id="loading-windows" width="28" height="30" patternUnits="userSpaceOnUse">
              <rect x="7" y="6" width="14" height="18" fill="#fffaf0" opacity="0.92" />
            </pattern>
            <g id="loading-tree">
              <rect x="-4" y="-60" width="8" height="60" fill="#6b4a32" />
              <circle cx="0" cy="-82" r="32" fill="#4f8f47" />
              <circle cx="-22" cy="-60" r="22" fill="#5d9b4f" />
              <circle cx="22" cy="-62" r="24" fill="#5d9b4f" />
            </g>
          </defs>

          <!-- left building -->
          <rect x="120" y="150" width="240" height="110" fill="#b56a50" />
          <rect x="130" y="160" width="220" height="90" fill="url(#loading-windows)" />
          <rect x="114" y="146" width="252" height="5" fill="#fffaf0" />
          <polygon points="112,150 156,116 324,116 368,150" fill="#54433d" />
          <rect x="190" y="124" width="18" height="16" fill="#fffaf0" />
          <polygon points="187,124 199,115 211,124" fill="#3a2e2a" />
          <rect x="270" y="124" width="18" height="16" fill="#fffaf0" />
          <polygon points="267,124 279,115 291,124" fill="#3a2e2a" />
          <rect x="140" y="104" width="12" height="22" fill="#8a4430" />

          <!-- main building with cupola -->
          <rect x="620" y="120" width="360" height="140" fill="#a14f37" />
          <rect x="632" y="134" width="336" height="116" fill="url(#loading-windows)" />
          <rect x="786" y="214" width="28" height="46" fill="#fffaf0" />
          <rect x="612" y="116" width="376" height="6" fill="#fffaf0" />
          <polygon points="612,116 668,74 932,74 988,116" fill="#4a3b36" />
          <rect x="690" y="90" width="20" height="18" fill="#fffaf0" />
          <polygon points="687,90 700,78 713,90" fill="#3a2e2a" />
          <rect x="745" y="90" width="20" height="18" fill="#fffaf0" />
          <polygon points="742,90 755,78 768,90" fill="#3a2e2a" />
          <rect x="835" y="90" width="20" height="18" fill="#fffaf0" />
          <polygon points="832,90 845,78 858,90" fill="#3a2e2a" />
          <rect x="890" y="90" width="20" height="18" fill="#fffaf0" />
          <polygon points="887,90 900,78 913,90" fill="#3a2e2a" />
          <rect x="640" y="62" width="14" height="24" fill="#8a4430" />
          <rect x="946" y="62" width="14" height="24" fill="#8a4430" />
          <rect x="776" y="40" width="48" height="36" fill="#fffaf0" />
          <rect x="786" y="48" width="10" height="20" fill="#6d8fa3" />
          <rect x="804" y="48" width="10" height="20" fill="#6d8fa3" />
          <polygon points="770,40 800,14 830,40" fill="#3a2e2a" />
          <rect x="799" y="0" width="2" height="14" fill="#3a2e2a" />

          <!-- right building -->
          <rect x="1160" y="140" width="260" height="120" fill="#a9553c" />
          <rect x="1170" y="152" width="240" height="98" fill="url(#loading-windows)" />
          <rect x="1154" y="136" width="272" height="5" fill="#fffaf0" />
          <polygon points="1154,136 1200,100 1380,100 1426,136" fill="#4a3b36" />
          <rect x="1215" y="112" width="18" height="16" fill="#fffaf0" />
          <polygon points="1212,112 1224,103 1236,112" fill="#3a2e2a" />
          <rect x="1345" y="112" width="18" height="16" fill="#fffaf0" />
          <polygon points="1342,112 1354,103 1366,112" fill="#3a2e2a" />
          <rect x="1275" y="76" width="30" height="26" fill="#fffaf0" />
          <polygon points="1271,76 1290,58 1309,76" fill="#3a2e2a" />
          <rect x="1289" y="46" width="2" height="12" fill="#3a2e2a" />

          <!-- trees (drawn last, so they stand in front of the buildings) -->
          <use href="#loading-tree" transform="translate(70 260)" />
          <use href="#loading-tree" transform="translate(430 260) scale(1.1)" />
          <use href="#loading-tree" transform="translate(560 260) scale(0.9)" />
          <use href="#loading-tree" transform="translate(1060 260) scale(0.95)" />
          <use href="#loading-tree" transform="translate(1110 260) scale(1.15)" />
          <use href="#loading-tree" transform="translate(1520 260) scale(1.2)" />
        </svg>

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
        <p class="loading-text" role="status">Loading<span class="loading-dots"></span></p>      </div>
    </main>
  `;
}
