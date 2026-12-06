const COOKIE_IMAGE = "images/cookie.png";

export function renderCookie() {
  if (COOKIE_IMAGE) {
    return `<img class="cookie-art" src="${COOKIE_IMAGE}" alt="Cookie the gingerbread doll" />`;
  }
  return `
    <svg class="cookie-art" viewBox="0 0 160 150" role="img" aria-label="Cookie the gingerbread doll">
      <g fill="none" stroke-linecap="round">
        <path d="M54 110 L20 134 M106 110 L140 134 M68 150 L58 196 M92 150 L102 196" stroke="#173b57" stroke-width="28"/>
        <path d="M54 110 L20 134 M106 110 L140 134 M68 150 L58 196 M92 150 L102 196" stroke="#dda057" stroke-width="18"/>
      </g>
      <g fill="#dda057" stroke="#173b57" stroke-width="5">
        <rect x="52" y="92" width="56" height="70" rx="26"/>
        <circle cx="80" cy="54" r="40"/>
      </g>
      <g fill="#173b57">
        <circle cx="66" cy="50" r="4.5"/>
        <circle cx="94" cy="50" r="4.5"/>
      </g>
      <path d="M66 68 Q80 80 94 68" fill="none" stroke="#173b57" stroke-width="4" stroke-linecap="round"/>
      <g fill="#e8836a" opacity=".6">
        <ellipse cx="54" cy="66" rx="7" ry="5"/>
        <ellipse cx="106" cy="66" rx="7" ry="5"/>
      </g>
      <g fill="#e8573a" stroke="#173b57" stroke-width="3">
        <circle cx="80" cy="112" r="5"/>
        <circle cx="80" cy="132" r="5"/>
      </g>
    </svg>`;
}
