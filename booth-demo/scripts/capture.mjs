/**
 * Regenerates iPad-size screenshots. Not part of the app build.
 *   cd /tmp/pw && npm install playwright && npx playwright install chromium
 *   NODE_PATH=/tmp/pw/node_modules node booth-demo/scripts/capture.mjs http://127.0.0.1:4173
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";

const pw = await import(process.env.PLAYWRIGHT || "playwright");
const chromium = pw.chromium || pw.default.chromium;

const base = process.argv[2] || "http://127.0.0.1:4173";
const out = path.resolve("docs/screenshots");
await mkdir(out, { recursive: true });

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--autoplay-policy=no-user-gesture-required"],
});
const context = await browser.newContext({
  viewport: { width: 1024, height: 768 },
  deviceScaleFactor: 1,
  hasTouch: true,
  recordVideo: { dir: out, size: { width: 1024, height: 768 } },
});
const page = await context.newPage();
const shots = [];

async function shot(name) {
  const file = path.join(out, `${name}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
  console.log("shot", name);
}

async function flow() {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.getByTestId("home").waitFor();
  await page.evaluate(() => navigator.serviceWorker?.ready);
  await shot("01-home");

  const before = await page.getAttribute("[data-screen]", "data-screen").catch(() => null);
  await page.getByTestId("cta-inperson").click();
  const after = await page.locator("[data-screen]").first().getAttribute("data-screen");
  if (after !== "home" || before && before !== "home") throw new Error("in-person link should be a no-op");

  await page.getByTestId("fast").scrollIntoViewIfNeeded();
  await shot("02-fast-urgent-care");
  await page.getByTestId("services").scrollIntoViewIfNeeded();
  await shot("03-services");

  await page.getByTestId("menu-services").click();
  await page.getByTestId("link-virtual").click();
  await page.getByTestId("virtual").waitFor();
  await shot("04-virtual-care");
  await page.getByTestId("cta-schedule-online").click();
  await page.locator("[data-screen=book]").waitFor();
  await shot("10-slots");
  await page.getByTestId("tab-overview").click();
  await shot("11-overview");
  await page.getByTestId("tab-book").click();
  await page.locator("[data-testid=slot]").first().click();
  await page.locator("[data-screen=reason]").waitFor();
  await shot("12-reason");
  await page.getByTestId("continue").click();
  await shot("13-phone");
  await page.getByTestId("phone").fill("(555) 555-0100");
  await page.getByTestId("continue").click();
  await page.getByTestId("phone-error").waitFor();
  await shot("14-phone-error");
  await page.getByTestId("phone").fill("5555555555");
  await page.getByTestId("continue").click();
  await page.locator("[data-screen=otp]").waitFor();
  await shot("15-otp");
  await page.getByTestId("continue").click();
  await shot("16-patient");
  await page.getByTestId("continue").click();
  await shot("17-insurance");
  await page.getByTestId("continue").click();
  await shot("18-review");
  await page.getByTestId("continue").click();
  await shot("19-confirmed");
  await page.getByTestId("continue").click();
  await page.locator("[data-screen=waiting]").waitFor();
  await shot("20-waiting");
  await page.getByTestId("enter-visit").click();
  await page.locator("[data-screen=visit]").waitFor();
  await page.waitForTimeout(600);
  await shot("21-visit");

  await page.waitForFunction(() => {
    const video = document.querySelector("video.provider-video");
    return video && Number.isFinite(video.duration) && video.duration > 0;
  }, null, { timeout: 8000 });
  const playing = await page.evaluate(() => {
    const video = document.querySelector("video.provider-video");
    return { paused: video.paused, muted: video.muted, t: video.currentTime, d: video.duration };
  });
  console.log("video", playing);
  if (playing.muted) throw new Error("provider video started muted");
  if (playing.paused && playing.t === 0) throw new Error("provider video did not start from the enter-visit tap");

  await page.evaluate(() => {
    const video = document.querySelector("video.provider-video");
    video.currentTime = video.duration;
  });
  await page.getByTestId("demo-complete").waitFor({ timeout: 8000 });
  await shot("22-demo-complete");

  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  if (stored !== 0) throw new Error(`demo persisted ${stored} storage entries`);

  await page.getByTestId("start-over").click();
  await page.getByTestId("home").waitFor();
  console.log("reset ok");
}

try {
  await flow();

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(base, { waitUntil: "networkidle" });
  await shot("portrait-home");
  await page.getByTestId("cta-telehealth").click();
  await page.locator("[data-screen=book]").waitFor();
  await shot("portrait-slots");

  await page.setViewportSize({ width: 1366, height: 1024 });
  await page.goto(base, { waitUntil: "networkidle" });
  await shot("ipad-pro-home");

  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.evaluate(async () => {
    const ready = await navigator.serviceWorker.ready;
    await ready.update();
  });
  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByTestId("home").waitFor({ timeout: 8000 });
  await page.getByTestId("cta-telehealth").click();
  await page.locator("[data-screen=book]").waitFor();
  console.log("offline reload ok");
  await context.setOffline(false);
} catch (error) {
  await page.screenshot({ path: path.join(out, "failure.png") }).catch(() => {});
  console.error(error);
  process.exitCode = 1;
} finally {
  await context.close();
  await browser.close();
  console.log(shots.join("\n"));
}
