import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import ffmpegPath from "ffmpeg-static";
import { startStaticServer } from "./static-server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const styleId = process.argv[2] || "01-chromatic-motion";
const demoDir = path.join(repoRoot, "demos", styleId);
const mediaDir = path.join(repoRoot, "assets", "media", styleId);
const tmpDir = path.join(__dirname, ".tmp-recordings");

fs.mkdirSync(mediaDir, { recursive: true });
fs.rmSync(tmpDir, { recursive: true, force: true });
fs.mkdirSync(tmpDir, { recursive: true });

async function injectDemoCursor(page) {
  await page.evaluate(() => {
    const style = document.createElement("style");
    style.textContent = `
      #opendev-demo-cursor {
        position: fixed;
        top: 0;
        left: 0;
        width: 28px;
        height: 28px;
        pointer-events: none;
        z-index: 999999;
        transform: translate3d(-100px, -100px, 0);
        transition: transform 0.04s linear;
        filter: drop-shadow(0 6px 12px rgba(15, 23, 42, 0.35));
      }
      #opendev-demo-cursor-halo {
        position: fixed;
        top: 0;
        left: 0;
        width: 34px;
        height: 34px;
        margin-left: -17px;
        margin-top: -17px;
        border-radius: 50%;
        border: 2.5px solid #2563EB;
        background: rgba(56, 189, 248, 0.22);
        pointer-events: none;
        z-index: 999998;
        opacity: 0;
        transform: translate3d(-100px, -100px, 0) scale(0.4);
        transition: opacity 0.25s ease, transform 0.25s ease;
      }
      #opendev-demo-cursor-halo.is-clicking {
        opacity: 1;
        transform: translate3d(var(--cx), var(--cy), 0) scale(1.25);
      }
    `;
    document.head.appendChild(style);

    const halo = document.createElement("div");
    halo.id = "opendev-demo-cursor-halo";
    document.body.appendChild(halo);

    const cursor = document.createElement("div");
    cursor.id = "opendev-demo-cursor";
    cursor.innerHTML = `<svg viewBox="0 0 28 28" width="28" height="28" fill="none">
      <path d="M5 3.5L22.5 13.8L14.2 15.8L10.8 24L5 3.5Z" fill="#0F172A" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
    </svg>`;
    document.body.appendChild(cursor);

    window.addEventListener("mousemove", (e) => {
      cursor.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 3}px, 0)`;
      halo.style.setProperty("--cx", `${e.clientX}px`);
      halo.style.setProperty("--cy", `${e.clientY}px`);
      if (!halo.classList.contains("is-clicking")) {
        halo.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(0.45)`;
      }
    });

    window.addEventListener("mousedown", () => {
      halo.classList.add("is-clicking");
    });

    window.addEventListener("mouseup", () => {
      setTimeout(() => halo.classList.remove("is-clicking"), 180);
    });
  });
}

async function smoothScrollTo(page, targetY, durationMs = 680) {
  await page.evaluate(
    ({ y, ms }) =>
      new Promise((resolve) => {
        const startY = window.scrollY;
        const delta = y - startY;
        const t0 = performance.now();
        const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const step = (now) => {
          const p = Math.min(1, (now - t0) / ms);
          window.scrollTo(0, startY + delta * ease(p));
          if (p < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      }),
    { y: targetY, ms: durationMs }
  );
}

async function centerOf(page, selector) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) throw new Error(`Selector no encontrado: ${selector}`);
  return { x: box.x + box.width / 2, y: box.y + box.height / 2, box };
}

const { url, close } = await startStaticServer(demoDir);
let browser;
let rawVideoPath = "";

try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: {
      dir: tmpDir,
      size: { width: 1280, height: 720 },
    },
  });

  const page = await ctx.newPage();
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(550);
  await injectDemoCursor(page);

  // --- Acto 1: Arrastrar la Esfera 3D y cambiar tarjeta frontal ---
  const sphere = await centerOf(page, "#sphereViewport");
  await page.mouse.move(sphere.x + 110, sphere.y, { steps: 18 });
  await page.waitForTimeout(160);
  await page.mouse.down();
  await page.mouse.move(sphere.x - 150, sphere.y + 12, { steps: 28 });
  await page.mouse.up();
  await page.waitForTimeout(550);

  // Clic en flecha siguiente de la esfera para mostrar snap y sincronización cromática
  const nextBtn = await centerOf(page, "#sphereNext");
  await page.mouse.move(nextBtn.x, nextBtn.y, { steps: 16 });
  await page.mouse.click(nextBtn.x, nextBtn.y);
  await page.waitForTimeout(520);

  // --- Acto 2: Selector de los 6 Ambientes Globales ---
  for (const [themeId, pauseMs] of [["solar-citrus", 620], ["obsidian-neon", 950], ["ocean-prism", 620]]) {
    const chip = await centerOf(page, `.theme-chip[data-theme-id="${themeId}"]`);
    await page.mouse.move(chip.x, chip.y, { steps: 14 });
    await page.mouse.click(chip.x, chip.y);
    await page.waitForTimeout(pauseMs);
  }

  // --- Acto 3: Dock Elástico con Cuerda SVG + Micro-Tilt 3D ---
  const dockY = await page.evaluate(() => {
    const el = document.getElementById("dock-section");
    return el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 82) : 640;
  });
  await smoothScrollTo(page, dockY, 640);
  await page.waitForTimeout(220);

  for (const filter of ["motion", "canvas", "all"]) {
    const tab = await centerOf(page, `.dock-tab[data-filter="${filter}"]`);
    await page.mouse.move(tab.x, tab.y, { steps: 14 });
    await page.mouse.click(tab.x, tab.y);
    await page.waitForTimeout(680);
  }

  // Pase suave sobre la primera tarjeta para lucir Micro-Tilt 3D
  const firstCard = await centerOf(page, ".tilt-card");
  await page.mouse.move(firstCard.x - 60, firstCard.y - 24, { steps: 14 });
  await page.mouse.move(firstCard.x + 68, firstCard.y + 20, { steps: 18 });
  await page.waitForTimeout(260);

  // --- Acto 4: Láminas Horizontales Expansibles ---
  const bladesY = await page.evaluate(() => {
    const el = document.getElementById("blades-section");
    return el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88) : 1380;
  });
  await smoothScrollTo(page, bladesY, 680);
  await page.waitForTimeout(260);

  const blade3 = await centerOf(page, ".blade:nth-child(3)");
  await page.mouse.move(blade3.x, blade3.y, { steps: 16 });
  await page.mouse.click(blade3.x, blade3.y);
  await page.waitForTimeout(680);

  const blade2 = await centerOf(page, ".blade:nth-child(2)");
  await page.mouse.move(blade2.x, blade2.y, { steps: 16 });
  await page.mouse.click(blade2.x, blade2.y);
  await page.waitForTimeout(620);

  // --- Acto 5: Campo Magnético de Flechas + Constelación ---
  const canvasY = await page.evaluate(() => {
    const el = document.getElementById("canvas-section");
    return el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 94) : 1960;
  });
  await smoothScrollTo(page, canvasY, 680);
  await page.waitForTimeout(220);

  const stage = await centerOf(page, "#canvasStage");
  const w = stage.box.width;
  const h = stage.box.height;
  // Curva fluida sobre el campo magnético de flechas
  for (let i = 0; i <= 36; i++) {
    const angle = (i / 36) * Math.PI * 2;
    const px = stage.x + Math.cos(angle) * (w * 0.28);
    const py = stage.y + Math.sin(angle * 2) * (h * 0.24);
    await page.mouse.move(px, py, { steps: 2 });
    await page.waitForTimeout(38);
  }

  // Alternar brevemente a Constelación Orbital
  const constBtn = await centerOf(page, `.mode-btn[data-canvas-mode="constellation"]`);
  await page.mouse.move(constBtn.x, constBtn.y, { steps: 14 });
  await page.mouse.click(constBtn.x, constBtn.y);
  await page.mouse.move(stage.x + 20, stage.y, { steps: 18 });
  await page.waitForTimeout(650);

  // Volver suavemente arriba y restaurar Aurora Pearl para loop limpio
  await smoothScrollTo(page, 0, 720);
  const auroraChip = await centerOf(page, `.theme-chip[data-theme-id="aurora-pearl"]`);
  await page.mouse.move(auroraChip.x, auroraChip.y, { steps: 12 });
  await page.mouse.click(auroraChip.x, auroraChip.y);
  await page.waitForTimeout(450);

  rawVideoPath = await page.video().path();
  await ctx.close();

  if (pageErrors.length > 0) {
    console.error("[record] PAGE ERRORS:", pageErrors);
    process.exitCode = 1;
  }
} finally {
  if (browser) await browser.close();
  await close();
}

// --- Transcodificación con ffmpeg-static -> MP4 + WebM + GIF optimizado ---
const outMp4 = path.join(mediaDir, "demo.mp4");
const outWebm = path.join(mediaDir, "demo.webm");
const outGif = path.join(mediaDir, "demo-preview.gif");
const palettePng = path.join(tmpDir, "palette.png");

console.log("[record] Transcodificando MP4 (H.264)...");
execFileSync(
  ffmpegPath,
  [
    "-y",
    "-ss", "0.55",
    "-i", rawVideoPath,
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "21",
    "-pix_fmt", "yuv420p",
    "-r", "30",
    "-movflags", "+faststart",
    "-an",
    outMp4,
  ],
  { stdio: "inherit" }
);

console.log("[record] Transcodificando WebM (VP9)...");
execFileSync(
  ffmpegPath,
  [
    "-y",
    "-ss", "0.55",
    "-i", rawVideoPath,
    "-c:v", "libvpx-vp9",
    "-crf", "32",
    "-b:v", "0",
    "-deadline", "good",
    "-cpu-used", "4",
    "-r", "30",
    "-an",
    outWebm,
  ],
  { stdio: "inherit" }
);

console.log("[record] Generando GIF optimizado para GitHub README...");
execFileSync(
  ffmpegPath,
  [
    "-y",
    "-ss", "0.55",
    "-i", rawVideoPath,
    "-vf", "fps=12,scale=780:-1:flags=lanczos,palettegen=max_colors=112:stats_mode=diff",
    palettePng,
  ],
  { stdio: "inherit" }
);

execFileSync(
  ffmpegPath,
  [
    "-y",
    "-ss", "0.55",
    "-i", rawVideoPath,
    "-i", palettePng,
    "-lavfi", "fps=12,scale=780:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3",
    outGif,
  ],
  { stdio: "inherit" }
);

fs.rmSync(tmpDir, { recursive: true, force: true });

for (const file of [outMp4, outWebm, outGif]) {
  const mb = (fs.statSync(file).size / (1024 * 1024)).toFixed(2);
  console.log(`[record] Generado: ${file} (${mb} MB)`);
}
