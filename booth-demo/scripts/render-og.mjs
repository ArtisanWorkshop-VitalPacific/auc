/**
 * Rebuild public/og-image.png from og/og-image.html.
 * Frame is provider.mp4 at 1.5s (speaking, slight smile — not the frozen last frame).
 *
 *   ffmpeg required
 *   PLAYWRIGHT=/path/to/playwright/index.js node scripts/render-og.mjs
 *   pngquant required to keep the PNG under 300 KB
 */
import { spawnSync } from "node:child_process";
import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const frame = path.join(root, "og/frame.jpg");
const html = path.join(root, "og/og-image.html");
const out = path.join(root, "public/og-image.png");
const raw = path.join(root, "og/.og-raw.png");

const extract = spawnSync(
  "ffmpeg",
  ["-y", "-ss", "1.5", "-i", path.join(root, "public/media/provider.mp4"), "-frames:v", "1", "-update", "1", "-q:v", "2", frame],
  { stdio: "inherit" },
);
if (extract.status !== 0) process.exit(extract.status ?? 1);

const pw = await import(process.env.PLAYWRIGHT || "playwright");
const chromium = pw.chromium || pw.default?.chromium;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(html).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const card = page.locator("#card");
await card.screenshot({ path: raw, type: "png" });
await browser.close();

const quant = spawnSync(
  "pngquant",
  ["--quality=60-90", "--speed", "1", "--force", "--output", out, raw],
  { stdio: "inherit" },
);
if (quant.status !== 0) process.exit(quant.status ?? 1);

const info = await stat(out);
if (info.size > 300 * 1024) {
  console.error(`og-image.png is ${info.size} bytes, over 300 KB`);
  process.exit(1);
}
const png = await readFile(out);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1200 || height !== 630) {
  console.error(`expected 1200x630, got ${width}x${height}`);
  process.exit(1);
}
console.log(`wrote ${out} ${width}x${height} ${info.size} bytes`);
await writeFile(path.join(root, "og/.gitignore"), ".og-raw.png\n");
