/* Placeholder images as inline SVG — no real roster photos in the build.
   ph({ w, h, label, tone }) -> data URI
   Swap for real images when SAG sends content. */
const TONES = [
  ["#2b2623", "#8a7a6e"],
  ["#1f1c1a", "#d8c4b6"],
  ["#3a3532", "#e9dccb"],
  ["#141210", "#a8978a"],
  ["#26221f", "#c9b5a6"],
];

export function ph({ w = 800, h = 1000, label = "", tone = 0 } = {}) {
  const [a, b] = TONES[Math.abs(tone) % TONES.length];
  const id = `g${tone}${w}${h}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs>
<rect width="100%" height="100%" fill="url(#${id})"/>
<circle cx="${w / 2}" cy="${h * 0.38}" r="${Math.min(w, h) * 0.16}" fill="${a}" opacity=".35"/>
<rect x="${w * 0.28}" y="${h * 0.56}" width="${w * 0.44}" height="${h * 0.5}" rx="${w * 0.2}" fill="${a}" opacity=".35"/>
<text x="50%" y="${h - 40}" text-anchor="middle" font-family="sans-serif" font-size="${Math.round(w / 26)}" letter-spacing="4" fill="#fff" opacity=".55">${label.toUpperCase()}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
