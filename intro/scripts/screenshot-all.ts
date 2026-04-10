import { chromium } from "@playwright/test";

const BASE_URL = process.argv[2] ?? "http://localhost:5175";
const TOTAL_SLIDES = 20;
const OUT_DIR = `${import.meta.dir}/../screenshots`;

const browser = await chromium.launch({
  executablePath: "/run/current-system/sw/bin/google-chrome",
});
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
});
const page = await context.newPage();

// Load first slide and wait for app to render
await page.goto(`${BASE_URL}/#/1`, { timeout: 10000, waitUntil: "networkidle" });
await page.waitForTimeout(500);

for (let i = 0; i < TOTAL_SLIDES; i++) {
  await page.goto(`${BASE_URL}/#/${i}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const path = `${OUT_DIR}/slide-${String(i).padStart(2, "0")}.png`;
  await page.screenshot({ path });
  console.log(`Captured slide ${i} → ${path}`);
}

await browser.close();
console.log(`Done. ${TOTAL_SLIDES} slides captured.`);
