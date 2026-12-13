import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { startStaticServer } from "./static-server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const styleId = process.argv[2] || "01-chromatic-motion";
const demoDir = styleId === "showcase" ? repoRoot : path.join(repoRoot, "demos", styleId);
const mediaDir = path.join(repoRoot, "assets", "media", styleId);

fs.mkdirSync(mediaDir, { recursive: true });

const { url, close } = await startStaticServer(demoDir);
const errors = [];
const checks = [];

let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });

  const targets = [
    { name: "desktop", viewport: { width: 1440, height: 900 } },
    { name: "mobile", viewport: { width: 393, height: 852 } },
  ];

  for (const { name, viewport } of targets) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    page.on("pageerror", (err) => errors.push(`${name}: ${err.message}`));

    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts?.ready;
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.complete ? img.decode?.().catch(() => {}) : new Promise((r) => { img.onload = img.onerror = r; })
        )
      );
    });
    await page.waitForTimeout(850);

    const metrics = await page.evaluate(() => {
      const overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const hiddenReveals = Array.from(document.querySelectorAll(".reveal")).filter(
        (el) => parseFloat(getComputedStyle(el).opacity) < 0.9
      ).length;
      return {
        overflowX,
        hiddenReveals,
        scrollHeight: document.documentElement.scrollHeight,
      };
    });

    checks.push({ name, ...metrics });
    const outPath = path.join(mediaDir, `preview-${name}.png`);
    await page.screenshot({ path: outPath, fullPage: true });
    console.log(`[verify] ${name} -> ${outPath} | overflowX=${metrics.overflowX}px | hiddenReveals=${metrics.hiddenReveals}`);
    await ctx.close();
  }
} finally {
  if (browser) await browser.close();
  await close();
}

console.log("[verify] ERRORS:", JSON.stringify(errors));
if (errors.length > 0) {
  process.exitCode = 1;
}
