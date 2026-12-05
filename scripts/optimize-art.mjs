import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC =
  process.env.ART_SRC ||
  "C:/Users/Mr THERENCE/Downloads/valère/wallpapers/naruto";
const OUT = path.resolve("public/art");
const MANIFEST = path.resolve("src/data/art.json");

// Source file (without extension) -> site slug.
const MAP = {
  "HYuAJBCbsAAFaPL": "naruto",
  "HYuAJBJaQAADe50": "sasuke",
  "HYuAJA8boAAtn0i": "sakura",
  "HYuAJBGaYAAL6Ym": "kakashi",
  "HYuAJA8a0AAO-DM": "itachi",
  "HYuAJA_bcAAzBKa": "hinata",
  "HYuAJBAaoAAhyP6": "lee",
  "HYuAJA-a0AAijhI": "gaara",
  "HYuAJA9a8AAqTTd": "shikamaru",
  "HYuAJEhb0AADhZP": "neji",
  "HYuAJA8a8AANVtz": "jiraiya",
  "HYuAJA9aoAAYc2q": "tsunade",
  "HYuAJBHasAAC_HQ": "orochimaru",
  "HYuAJBCaoAACwX5": "minato",
  "HYuAJBHa4AAoIbI": "hashirama",
  "HYuAJBMa8AAwQS0": "madara",
  "HYuAJBTbMAAv8Et": "obito",
  "HYuAJA9bcAAPLGb": "pain",
  "HYuAJBIaYAAEg6B": "kisame",
  "HYuAJEragAANkpk": "bee",
};

const PAPER = [243, 239, 230];
const hex = (c) => `#${[c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
const mix = (c, target, t) => ({
  r: Math.round(c.r + (target[0] - c.r) * t),
  g: Math.round(c.g + (target[1] - c.g) * t),
  b: Math.round(c.b + (target[2] - c.b) * t),
});

// The posters are mostly fog, so average colour is always near-white.
// Sample the most saturated mid-tone pixels instead to get a usable accent.
async function accentOf(image) {
  const { data, info } = await image
    .clone()
    .resize(72, 128, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const picks = [];
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    const s = max === 0 ? 0 : d / max;
    const v = max;
    if (s > 0.2 && v > 0.12 && v < 0.94) {
      picks.push({ r, g, b, score: s * (1 - Math.abs(v - 0.55)) });
    }
  }
  picks.sort((a, b) => b.score - a.score);
  const top = picks.slice(0, Math.max(20, Math.floor(picks.length * 0.06)));
  if (!top.length) return null;
  const avg = top.reduce(
    (a, p) => ({ r: a.r + p.r, g: a.g + p.g, b: a.b + p.b }),
    { r: 0, g: 0, b: 0 }
  );
  const n = top.length;
  return {
    r: Math.round((avg.r / n) * 255),
    g: Math.round((avg.g / n) * 255),
    b: Math.round((avg.b / n) * 255),
  };
}

await mkdir(OUT, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};

for (const [file, slug] of Object.entries(MAP)) {
  const input = path.join(SRC, `${file}.jpeg`);
  const image = sharp(input).rotate();
  const meta = await image.metadata();
  const widths = slug === "naruto" ? [480, 800, 1280, 1600] : [480, 800, 1280];

  if (!process.env.SKIP_IMAGES) {
    for (const w of widths) {
      await image
        .clone()
        .resize({ width: w })
        .avif({ quality: 50, effort: 5 })
        .toFile(path.join(OUT, `${slug}-${w}.avif`));
      await image
        .clone()
        .resize({ width: w })
        .webp({ quality: 72, effort: 4 })
        .toFile(path.join(OUT, `${slug}-${w}.webp`));
    }
  }

  const lqip = await image.clone().resize(20).blur(1.4).webp({ quality: 42 }).toBuffer();
  const stats = await image.clone().resize(96).stats();
  const accent = (await accentOf(image)) || stats.dominant;
  const tint = mix(accent, PAPER, 0.86);

  manifest[slug] = {
    width: meta.width,
    height: meta.height,
    widths,
    lqip: `data:image/webp;base64,${lqip.toString("base64")}`,
    dominant: hex(accent),
    tint: hex(tint),
  };
  console.log(`art: ${slug} (${widths.join("/")}) ${hex(accent)}`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 1));

// Social card: 1200x630, paper on the left, Naruto print on the right.
const poster = await sharp(path.join(SRC, "HYuAJBCbsAAFaPL.jpeg"))
  .resize({ height: 630 })
  .toBuffer();
const posterWidth = Math.round((630 * 9) / 16);
const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f3efe6"/>
  <circle cx="104" cy="176" r="16" fill="#a8342a"/>
  <text x="90" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="132" letter-spacing="-3" fill="#0f0e0c">NARUTO</text>
  <text x="94" y="356" font-family="'Courier New', monospace" font-size="21" letter-spacing="10" fill="#a8342a">THE WILL OF FIRE</text>
  <line x1="94" y1="408" x2="700" y2="408" stroke="#0f0e0c" stroke-opacity=".18"/>
  <text x="94" y="456" font-family="'Courier New', monospace" font-size="15" letter-spacing="3" fill="#0f0e0c" fill-opacity=".62">AN UNOFFICIAL EXHIBITION · 20 SHINOBI</text>
  <text x="94" y="560" font-family="'Courier New', monospace" font-size="13" letter-spacing="2" fill="#0f0e0c" fill-opacity=".45">ARTWORK © @AESTHETICSGUYZ</text>
  <rect x="${1200 - posterWidth - 44}" y="0" width="1" height="630" fill="#0f0e0c" fill-opacity=".16"/>
</svg>`;

await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#f3efe6" },
})
  .composite([
    { input: Buffer.from(svg), top: 0, left: 0 },
    { input: poster, top: 0, left: 1200 - posterWidth },
  ])
  .jpeg({ quality: 88 })
  .toFile(path.resolve("public/og.jpg"));

console.log("og.jpg written");
