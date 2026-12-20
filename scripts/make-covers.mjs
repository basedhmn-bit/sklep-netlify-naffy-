// Generuje okładki SVG dla każdego produktu z data/products.json.
// Uruchamiane automatycznie przez Netlify jako komenda build (netlify.toml).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(readFileSync(path.join(root, "data", "products.json"), "utf8"));
const outDir = path.join(root, "img");
mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Łamanie tytułu na krótkie linijki (max ~14 znaków, max 3 linie).
function wrapTitle(title) {
  const words = title.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 14 && cur) {
      lines.push(cur.trim());
      cur = w;
      if (lines.length === 2) break;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur && lines.length < 3) lines.push(cur);
  return lines.slice(0, 3);
}

for (const p of data.products) {
  const lines = wrapTitle(p.title);
  const y0 = 470;
  const textSvg = lines
    .map((ln, i) => `  <text x="60" y="${y0 + i * 62}" font-size="52" font-weight="800" fill="#ffffff">${esc(ln)}</text>`)
    .join("\n");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
  <defs>
    <linearGradient id="g-${p.slug}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.coverFrom}"/>
      <stop offset="1" stop-color="${p.coverTo}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="750" fill="url(#g-${p.slug})"/>
  <circle cx="500" cy="120" r="180" fill="#ffffff" opacity="0.12"/>
  <circle cx="90" cy="640" r="140" fill="#000000" opacity="0.15"/>
${textSvg}
  <rect x="60" y="${y0 + lines.length * 62 + 30}" width="180" height="56" rx="28" fill="#ffffff" opacity="0.92"/>
  <text x="150" y="${y0 + lines.length * 62 + 67}" font-size="30" font-weight="800" text-anchor="middle" fill="#111827">${p.price} zł</text>
</svg>
`;
  writeFileSync(path.join(outDir, `${p.slug}.svg`), svg);
  console.log(`ok: img/${p.slug}.svg`);
}
