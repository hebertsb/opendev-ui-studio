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
const demoDir = styleId === "showcase" ? repoRoot : path.join(repoRoot, "demos", styleId);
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
        border: 2.5px solid #10B981;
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

    window.addEventListener("mousedown", () => halo.classList.add("is-clicking"));
    window.addEventListener("mouseup", () => setTimeout(() => halo.classList.remove("is-clicking"), 180));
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

async function sectionScrollY(page, id, offset = 82) {
  return page.evaluate(
    ({ targetId, off }) => {
      const el = document.getElementById(targetId);
      return el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - off) : 0;
    },
    { targetId: id, off: offset }
  );
}

async function choreographChromaticMotion(page) {
  const sphere = await centerOf(page, "#sphereViewport");
  await page.mouse.move(sphere.x + 110, sphere.y, { steps: 18 });
  await page.waitForTimeout(160);
  await page.mouse.down();
  await page.mouse.move(sphere.x - 150, sphere.y + 12, { steps: 28 });
  await page.mouse.up();
  await page.waitForTimeout(550);

  const nextBtn = await centerOf(page, "#sphereNext");
  await page.mouse.move(nextBtn.x, nextBtn.y, { steps: 16 });
  await page.mouse.click(nextBtn.x, nextBtn.y);
  await page.waitForTimeout(520);

  for (const [themeId, pauseMs] of [["solar-citrus", 620], ["obsidian-neon", 950], ["ocean-prism", 620]]) {
    const chip = await centerOf(page, `.theme-chip[data-theme-id="${themeId}"]`);
    await page.mouse.move(chip.x, chip.y, { steps: 14 });
    await page.mouse.click(chip.x, chip.y);
    await page.waitForTimeout(pauseMs);
  }

  await smoothScrollTo(page, await sectionScrollY(page, "dock-section", 82), 640);
  await page.waitForTimeout(220);

  for (const filter of ["motion", "canvas", "all"]) {
    const tab = await centerOf(page, `.dock-tab[data-filter="${filter}"]`);
    await page.mouse.move(tab.x, tab.y, { steps: 14 });
    await page.mouse.click(tab.x, tab.y);
    await page.waitForTimeout(680);
  }

  const firstCard = await centerOf(page, ".tilt-card");
  await page.mouse.move(firstCard.x - 60, firstCard.y - 24, { steps: 14 });
  await page.mouse.move(firstCard.x + 68, firstCard.y + 20, { steps: 18 });
  await page.waitForTimeout(260);

  await smoothScrollTo(page, await sectionScrollY(page, "blades-section", 88), 680);
  await page.waitForTimeout(260);

  for (const nth of [3, 2]) {
    const blade = await centerOf(page, `.blade:nth-child(${nth})`);
    await page.mouse.move(blade.x, blade.y, { steps: 16 });
    await page.mouse.click(blade.x, blade.y);
    await page.waitForTimeout(640);
  }

  await smoothScrollTo(page, await sectionScrollY(page, "canvas-section", 94), 680);
  await page.waitForTimeout(220);

  const stage = await centerOf(page, "#canvasStage");
  for (let i = 0; i <= 36; i++) {
    const angle = (i / 36) * Math.PI * 2;
    const px = stage.x + Math.cos(angle) * (stage.box.width * 0.28);
    const py = stage.y + Math.sin(angle * 2) * (stage.box.height * 0.24);
    await page.mouse.move(px, py, { steps: 2 });
    await page.waitForTimeout(38);
  }

  const constBtn = await centerOf(page, `.mode-btn[data-canvas-mode="constellation"]`);
  await page.mouse.move(constBtn.x, constBtn.y, { steps: 14 });
  await page.mouse.click(constBtn.x, constBtn.y);
  await page.mouse.move(stage.x + 20, stage.y, { steps: 18 });
  await page.waitForTimeout(650);

  await smoothScrollTo(page, 0, 720);
  const auroraChip = await centerOf(page, `.theme-chip[data-theme-id="aurora-pearl"]`);
  await page.mouse.move(auroraChip.x, auroraChip.y, { steps: 12 });
  await page.mouse.click(auroraChip.x, auroraChip.y);
  await page.waitForTimeout(450);
}

async function choreographCorporatePrecision(page) {
  // Acto 1: Barrer Constelación del Hero + Arrastrar Isotipo 3D
  const hero = await centerOf(page, "#heroStage");
  await page.mouse.move(hero.x - 200, hero.y - 40, { steps: 8 });
  await page.mouse.move(hero.x - 30, hero.y + 30, { steps: 8 });

  const iso = await centerOf(page, "#logo3dStage");
  await page.mouse.move(iso.x - 40, iso.y, { steps: 8 });
  await page.mouse.down();
  await page.mouse.move(iso.x + 110, iso.y - 44, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(450);

  // Acto 2: Modo Noche + Acentos Ejecutivos (Índigo -> Coral)
  const modeBtn = await centerOf(page, "#themeModeBtn");
  await page.mouse.move(modeBtn.x, modeBtn.y, { steps: 8 });
  await page.mouse.click(modeBtn.x, modeBtn.y);
  await page.waitForTimeout(750);

  for (const [acento, pauseMs] of [["indigo", 550], ["coral", 550]]) {
    const btn = await centerOf(page, `.accent-btn[data-acento-id="${acento}"]`);
    await page.mouse.move(btn.x, btn.y, { steps: 7 });
    await page.mouse.click(btn.x, btn.y);
    await page.waitForTimeout(pauseMs);
  }

  // Acto 3: Marquee Pausable + 4 Micro-Canvases de Servicios
  await smoothScrollTo(page, await sectionScrollY(page, "services-section", 140), 480);
  const marquee = await centerOf(page, ".marquee-viewport");
  await page.mouse.move(marquee.x, marquee.y, { steps: 8 });
  await page.waitForTimeout(550);

  await smoothScrollTo(page, await sectionScrollY(page, "services-section", 64), 380);
  await page.mouse.move(640, 380, { steps: 8 });
  await page.waitForTimeout(800);

  // Acto 4: Campo Magnético de Flechas + Cambio de acento en vivo
  await smoothScrollTo(page, await sectionScrollY(page, "magnetic-section", 96), 480);
  await page.waitForTimeout(180);

  const cianBtn = await centerOf(page, `.mini-pill-btn[data-quick-acento="cian"]`);
  await page.mouse.move(cianBtn.x, cianBtn.y, { steps: 8 });
  await page.mouse.click(cianBtn.x, cianBtn.y);
  await page.waitForTimeout(220);

  const field = await centerOf(page, "#fieldStage");
  for (let i = 0; i <= 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const px = field.x + Math.cos(angle) * (field.box.width * 0.28);
    const py = field.y + Math.sin(angle * 2) * (field.box.height * 0.24);
    await page.mouse.move(px, py, { steps: 2 });
    await page.waitForTimeout(30);
  }

  // Acto 5: Volver arriba y restaurar Modo Día + Esmeralda para loop limpio
  await smoothScrollTo(page, 0, 500);
  const esmBtn = await centerOf(page, `.accent-btn[data-acento-id="esmeralda"]`);
  await page.mouse.move(esmBtn.x, esmBtn.y, { steps: 7 });
  await page.mouse.click(esmBtn.x, esmBtn.y);
  const backDay = await centerOf(page, "#themeModeBtn");
  await page.mouse.move(backDay.x, backDay.y, { steps: 7 });
  await page.mouse.click(backDay.x, backDay.y);
  await page.waitForTimeout(450);
}

async function choreographLuxuryEditorial(page) {
  // Acto 1: Esculpir el reflejo metálico en el Escenario Spotlight
  const spot = await centerOf(page, "#spotlightStage");
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 1.5;
    await page.mouse.move(spot.x + Math.cos(a) * 145, spot.y + Math.sin(a) * 115, { steps: 2 });
    await page.waitForTimeout(32);
  }

  // Acto 2: Edición Obsidiana + Acabados Metálicos (Zafiro -> Esmeralda)
  const edBtn = await centerOf(page, "#editionToggleBtn");
  await page.mouse.move(edBtn.x, edBtn.y, { steps: 8 });
  await page.mouse.click(edBtn.x, edBtn.y);
  await page.waitForTimeout(750);

  for (const [fin, pauseMs] of [["zafiro", 550], ["esmeralda", 550]]) {
    const chip = await centerOf(page, `.finish-chip[data-finish="${fin}"]`);
    await page.mouse.move(chip.x, chip.y, { steps: 7 });
    await page.mouse.click(chip.x, chip.y);
    await page.waitForTimeout(pauseMs);
  }

  // Acto 3: Índice Editorial Interactivo (Capítulos 02 -> 03 -> 04)
  await smoothScrollTo(page, await sectionScrollY(page, "chapters-section", 76), 480);
  await page.waitForTimeout(200);
  for (const ch of [1, 2, 3]) {
    const row = await centerOf(page, `.chapter-row[data-chapter="${ch}"]`);
    await page.mouse.move(row.x, row.y, { steps: 7 });
    await page.mouse.click(row.x, row.y);
    await page.waitForTimeout(540);
  }

  // Acto 4: Comparador Interactivo de Cortina (Marfil vs Obsidiana)
  await smoothScrollTo(page, await sectionScrollY(page, "compare-section", 84), 500);
  await page.waitForTimeout(200);
  const comp = await centerOf(page, "#curtainCompare");
  const handle = await centerOf(page, "#curtainHandle");
  await page.mouse.move(handle.x, handle.y, { steps: 7 });
  await page.mouse.down();
  await page.mouse.move(comp.box.x + comp.box.width * 0.22, comp.y, { steps: 12 });
  await page.waitForTimeout(240);
  await page.mouse.move(comp.box.x + comp.box.width * 0.80, comp.y, { steps: 14 });
  await page.waitForTimeout(240);
  await page.mouse.move(comp.box.x + comp.box.width * 0.52, comp.y, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(280);

  // Acto 5: Regresar al Hero y restaurar Champán + Marfil
  await smoothScrollTo(page, 0, 500);
  const champ = await centerOf(page, `.finish-chip[data-finish="champan"]`);
  await page.mouse.move(champ.x, champ.y, { steps: 7 });
  await page.mouse.click(champ.x, champ.y);
  const backMarfil = await centerOf(page, "#editionToggleBtn");
  await page.mouse.move(backMarfil.x, backMarfil.y, { steps: 7 });
  await page.mouse.click(backMarfil.x, backMarfil.y);
  await page.waitForTimeout(450);
}

async function choreographThematicRealism(page) {
  // Acto 1: Desplazar la unidad intermodal realista al bajar (scroll real)
  await page.waitForTimeout(350);
  await smoothScrollTo(page, 360, 1050);
  await page.waitForTimeout(450);

  // Acto 2: Banda de Servicios Operativos (clic en Marítimo & 3PL -> Carga Crítica)
  await smoothScrollTo(page, await sectionScrollY(page, "services", 70), 520);
  await page.waitForTimeout(220);
  for (const svc of ["sea", "air"]) {
    const p = await centerOf(page, `.pillar[data-service="${svc}"]`);
    await page.mouse.move(p.x, p.y, { steps: 7 });
    await page.mouse.click(p.x, p.y);
    await page.waitForTimeout(480);
  }

  // Acto 3: Fiabilidad + Scroll Text Reveal (iluminación progresiva de palabras)
  await smoothScrollTo(page, await sectionScrollY(page, "reliability", 78), 750);
  await page.waitForTimeout(600);

  // Acto 4: Escena Cinematográfica del Carguero Aéreo
  await smoothScrollTo(page, await sectionScrollY(page, "shortsea", 64), 760);
  await page.waitForTimeout(750);

  // Acto 5: Cotizador Funcional Real (cambiar modalidad -> cambiar peso -> confirmar ruta)
  await smoothScrollTo(page, await sectionScrollY(page, "quote", 70), 620);
  await page.waitForTimeout(220);

  const seaTab = await centerOf(page, `.mode-tab[data-mode="sea"]`);
  await page.mouse.move(seaTab.x, seaTab.y, { steps: 7 });
  await page.mouse.click(seaTab.x, seaTab.y);
  await page.waitForTimeout(420);

  const range = await centerOf(page, "#weightRange");
  await page.mouse.move(range.x, range.y, { steps: 6 });
  await page.mouse.down();
  await page.mouse.move(range.box.x + range.box.width * 0.78, range.y, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(380);

  const submit = await centerOf(page, "#submitQuoteBtn");
  await page.mouse.move(submit.x, submit.y, { steps: 7 });
  await page.mouse.click(submit.x, submit.y);
  await page.waitForTimeout(750);

  // Acto 6: Probar paleta Aviación y regresar al Hero inicial
  await smoothScrollTo(page, 0, 780);
  await page.waitForTimeout(450);
}

async function choreographKineticSport(page) {
  // Acto 1: Micro-tilt 3D sobre la zapatilla + explorar zonas técnicas
  const stage = await centerOf(page, "#shoeStage");
  await page.mouse.move(stage.x - 140, stage.y - 50, { steps: 10 });
  await page.mouse.move(stage.x + 150, stage.y + 40, { steps: 12 });
  await page.mouse.move(stage.x, stage.y, { steps: 8 });

  for (const z of ["foam", "mesh"]) {
    const btn = await centerOf(page, `.hs-btn[data-zone="${z}"]`);
    await page.mouse.move(btn.x, btn.y, { steps: 7 });
    await page.mouse.click(btn.x, btn.y);
    await page.waitForTimeout(420);
  }

  // Acto 2: Cambiar colorways deportivos (Solar -> Hyper -> Crimson)
  for (const [cw, ms] of [["solar", 550], ["hyper", 550], ["crimson", 550]]) {
    const cbtn = await centerOf(page, `.cw-btn[data-cw="${cw}"]`);
    await page.mouse.move(cbtn.x, cbtn.y, { steps: 7 });
    await page.mouse.click(cbtn.x, cbtn.y);
    await page.waitForTimeout(ms);
  }

  // Acto 3: Cinta cinética + Ingeniería + Pista nocturna
  await smoothScrollTo(page, await sectionScrollY(page, "tech-section", 76), 540);
  await page.waitForTimeout(450);
  await smoothScrollTo(page, await sectionScrollY(page, "track-section", 72), 620);
  await page.waitForTimeout(680);

  // Acto 4: Simulador de Ritmo & Zancada (42K -> mover ritmo -> 10K)
  await smoothScrollTo(page, await sectionScrollY(page, "pace-section", 76), 620);
  await page.waitForTimeout(220);

  const d42 = await centerOf(page, `.dist-btn[data-km="42.195"]`);
  await page.mouse.move(d42.x, d42.y, { steps: 7 });
  await page.mouse.click(d42.x, d42.y);
  await page.waitForTimeout(400);

  const slider = await centerOf(page, "#paceSlider");
  await page.mouse.move(slider.x, slider.y, { steps: 6 });
  await page.mouse.down();
  await page.mouse.move(slider.box.x + slider.box.width * 0.22, slider.y, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(550);

  const d10 = await centerOf(page, `.dist-btn[data-km="10"]`);
  await page.mouse.move(d10.x, d10.y, { steps: 7 });
  await page.mouse.click(d10.x, d10.y);
  await page.waitForTimeout(550);

  // Acto 5: Regresar al Hero y restaurar Volt Lime
  await smoothScrollTo(page, 0, 620);
  const voltBtn = await centerOf(page, `.cw-btn[data-cw="volt"]`);
  await page.mouse.move(voltBtn.x, voltBtn.y, { steps: 7 });
  await page.mouse.click(voltBtn.x, voltBtn.y);
  await page.waitForTimeout(420);
}

async function choreographPlayfulStudio(page) {
  // Acto 1: Jugar con el Gooey Blob líquido en el Hero
  const hero = await centerOf(page, "#heroPlayground");
  await page.mouse.move(hero.x - 160, hero.y - 40, { steps: 10 });
  await page.mouse.move(hero.x + 180, hero.y + 30, { steps: 12 });

  // Acto 2: Pulsar tecla X (Modo Rayos-X Blueprint) + probar paleta Cobalto
  const xrayBtn = await centerOf(page, "#xrayToggleBtn");
  await page.mouse.move(xrayBtn.x, xrayBtn.y, { steps: 8 });
  await page.mouse.click(xrayBtn.x, xrayBtn.y);
  await page.waitForTimeout(850);

  const cobBtn = await centerOf(page, `.ink-btn[data-tinta-id="cobalto"]`);
  await page.mouse.move(cobBtn.x, cobBtn.y, { steps: 7 });
  await page.mouse.click(cobBtn.x, cobBtn.y);
  await page.waitForTimeout(480);

  // Salir de Rayos-X para ver los colores vivos en las siguientes secciones
  await page.mouse.move(xrayBtn.x, xrayBtn.y, { steps: 7 });
  await page.mouse.click(xrayBtn.x, xrayBtn.y);
  await page.waitForTimeout(350);

  // Acto 3: Ink Fill al scroll
  await smoothScrollTo(page, await sectionScrollY(page, "ink-section", 76), 540);
  await page.waitForTimeout(420);

  // Acto 4: Monitor Creativo por Canales (CH 02 -> CH 03 -> Perilla CH 04)
  await smoothScrollTo(page, await sectionScrollY(page, "monitor-section", 70), 580);
  await page.waitForTimeout(220);

  for (const ch of [1, 2]) {
    const btn = await centerOf(page, `.ch-btn[data-ch="${ch}"]`);
    await page.mouse.move(btn.x, btn.y, { steps: 7 });
    await page.mouse.click(btn.x, btn.y);
    await page.waitForTimeout(540);
  }
  const dial = await centerOf(page, "#tvDialBtn");
  await page.mouse.move(dial.x, dial.y, { steps: 7 });
  await page.mouse.click(dial.x, dial.y);
  await page.waitForTimeout(540);

  // Acto 5: Mazo de Cartas Arrastrables (arrastrar y lanzar carta física + botón)
  await smoothScrollTo(page, await sectionScrollY(page, "cards-section", 76), 600);
  await page.waitForTimeout(240);

  const stack = await centerOf(page, "#cardStack");
  await page.mouse.move(stack.x, stack.y, { steps: 7 });
  await page.mouse.down();
  await page.mouse.move(stack.x + 170, stack.y - 26, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(600);

  const toss = await centerOf(page, "#tossCardBtn");
  await page.mouse.move(toss.x, toss.y, { steps: 7 });
  await page.mouse.click(toss.x, toss.y);
  await page.waitForTimeout(580);

  // Acto 6: Volver arriba y restaurar Bermellón para loop limpio
  await smoothScrollTo(page, 0, 620);
  const berm = await centerOf(page, `.ink-btn[data-tinta-id="bermellon"]`);
  await page.mouse.move(berm.x, berm.y, { steps: 7 });
  await page.mouse.click(berm.x, berm.y);
  await page.waitForTimeout(420);
}

async function choreographFintechCashFlow(page) {
  // Acto 1: Simular ingreso +$1,850 para hacer rodar el Odometer hacia arriba
  const dep = await centerOf(page, "#depositDemoBtn");
  await page.mouse.move(dep.x, dep.y, { steps: 8 });
  await page.mouse.click(dep.x, dep.y);
  await page.waitForTimeout(750);

  // Acto 2: Abrir Modal Enviar Dinero -> elegir $1,400 -> enviar (Odometer rueda hacia abajo + fila viva)
  const sendBtn = await centerOf(page, "#openTransferBtn");
  await page.mouse.move(sendBtn.x, sendBtn.y, { steps: 7 });
  await page.mouse.click(sendBtn.x, sendBtn.y);
  await page.waitForTimeout(420);

  const amt1400 = await centerOf(page, `.amt-btn[data-amt="1400"]`);
  await page.mouse.move(amt1400.x, amt1400.y, { steps: 7 });
  await page.mouse.click(amt1400.x, amt1400.y);
  await page.waitForTimeout(300);

  const confirmBtn = await centerOf(page, "#confirmTransferBtn");
  await page.mouse.move(confirmBtn.x, confirmBtn.y, { steps: 7 });
  await page.mouse.click(confirmBtn.x, confirmBtn.y);
  await page.waitForTimeout(800);

  // Acto 3: Tarjeta 3D Micro-Tilt + Cambio de acabado Ámbar + Congelar Tarjeta
  const card = await centerOf(page, "#virtualCard");
  await page.mouse.move(card.x - 95, card.y - 35, { steps: 8 });
  await page.mouse.move(card.x + 95, card.y + 30, { steps: 10 });

  const ambar = await centerOf(page, `.skin-dot[data-skin="ambar"]`);
  await page.mouse.move(ambar.x, ambar.y, { steps: 7 });
  await page.mouse.click(ambar.x, ambar.y);
  await page.waitForTimeout(420);

  const freeze = await centerOf(page, "#freezeToggle");
  await page.mouse.move(freeze.x, freeze.y, { steps: 7 });
  await page.mouse.click(freeze.x, freeze.y);
  await page.waitForTimeout(780);

  // Acto 4: Bajar a Aprobaciones + Transacciones en vivo -> Aprobar solicitud en 1 clic
  await smoothScrollTo(page, await sectionScrollY(page, "approvalsSection", 88), 540);
  await page.waitForTimeout(240);

  const apBtn = await centerOf(page, `.approve-btn[data-approve-id="ap-1"]`);
  await page.mouse.move(apBtn.x, apBtn.y, { steps: 7 });
  await page.mouse.click(apBtn.x, apBtn.y);
  await page.waitForTimeout(680);

  // Acto 5: Cambiar a Modo Noche Fintech + volver arriba para ver el Odometer y Tarjeta 3D en Dark Mode
  await smoothScrollTo(page, 0, 560);
  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 8 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(900);

  // Descongelar y volver a Cobalto + Día para cierre limpio
  const freezeBack = await centerOf(page, "#freezeToggle");
  await page.mouse.move(freezeBack.x, freezeBack.y, { steps: 6 });
  await page.mouse.click(freezeBack.x, freezeBack.y);
  const cob = await centerOf(page, `.skin-dot[data-skin="cobalto"]`);
  await page.mouse.move(cob.x, cob.y, { steps: 6 });
  await page.mouse.click(cob.x, cob.y);
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 6 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(420);
}

async function choreographSalesCrmSolar(page) {
  // Acto 1: Cerrar trato en Negociación ("Velo Energy" $28,000) -> partículas Canvas + Anillo de Meta sube a 78%
  await page.waitForTimeout(300);
  const winDeal = await centerOf(page, `.advance-btn[data-adv-id="d5"]`);
  await page.mouse.move(winDeal.x, winDeal.y, { steps: 9 });
  await page.mouse.click(winDeal.x, winDeal.y);
  await page.waitForTimeout(950);

  // Acto 2: Avanzar trato en Propuesta ("NubeLogix") a Negociación en 1 clic
  const advDeal = await centerOf(page, `.advance-btn[data-adv-id="d3"]`);
  await page.mouse.move(advDeal.x, advDeal.y, { steps: 8 });
  await page.mouse.click(advDeal.x, advDeal.y);
  await page.waitForTimeout(520);

  // Acto 3: Abrir Modal "+ Nuevo trato" y crear "Nexo Solar Labs" ($22,500)
  const newBtn = await centerOf(page, "#newDealBtn");
  await page.mouse.move(newBtn.x, newBtn.y, { steps: 8 });
  await page.mouse.click(newBtn.x, newBtn.y);
  await page.waitForTimeout(420);

  const submitBtn = await centerOf(page, "#createDealSubmit");
  await page.mouse.move(submitBtn.x, submitBtn.y, { steps: 7 });
  await page.mouse.click(submitBtn.x, submitBtn.y);
  await page.waitForTimeout(680);

  // Acto 4: Probar paleta solar Coral + bajar para ver Embudo de Ventas y Líderes actualizados
  const coralDot = await centerOf(page, `.solar-dot[data-solar-id="coral"]`);
  await page.mouse.move(coralDot.x, coralDot.y, { steps: 7 });
  await page.mouse.click(coralDot.x, coralDot.y);
  await page.waitForTimeout(420);

  await smoothScrollTo(page, await sectionScrollY(page, "funnelSection", 110), 560);
  await page.waitForTimeout(780);

  // Acto 5: Subir al Hero, alternar a Modo Noche Solar y volver a Mandarina + Día para loop limpio
  await smoothScrollTo(page, 0, 560);
  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 8 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(880);

  const mandDot = await centerOf(page, `.solar-dot[data-solar-id="mandarina"]`);
  await page.mouse.move(mandDot.x, mandDot.y, { steps: 6 });
  await page.mouse.click(mandDot.x, mandDot.y);
  await page.waitForTimeout(180);
  const themeBtnBack = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtnBack.x, themeBtnBack.y, { steps: 6 });
  await page.mouse.click(themeBtnBack.x, themeBtnBack.y);
  await page.mouse.move(640, 320, { steps: 10 });
  await page.waitForTimeout(600);
}

async function choreographAiDevopsCommand(page) {
  // Acto 1: Ejecutar despliegue v4.9 en vivo (5 etapas CI/CD + Radar barriendo)
  await page.waitForTimeout(260);
  const deployBtn = await centerOf(page, "#deployBtn");
  await page.mouse.move(deployBtn.x, deployBtn.y, { steps: 8 });
  await page.mouse.click(deployBtn.x, deployBtn.y);
  await page.waitForTimeout(1950);

  // Acto 2: Simular incidente SRE en Kestrel-Router -> ver Radar & Sparkline en alerta -> Auto-remediar
  const incBtn = await centerOf(page, "#incidentBtn");
  await page.mouse.move(incBtn.x, incBtn.y, { steps: 7 });
  await page.mouse.click(incBtn.x, incBtn.y);
  await page.waitForTimeout(820);

  const remBtn = await centerOf(page, "#incidentBtn");
  await page.mouse.move(remBtn.x, remBtn.y, { steps: 6 });
  await page.mouse.click(remBtn.x, remBtn.y);
  await page.waitForTimeout(550);

  // Acto 3: Bajar a Flota de Agentes + Consola de Trazas -> escalar Vega-SQL y filtrar DEPLOY
  await smoothScrollTo(page, await sectionScrollY(page, "fleetSection", 88), 520);
  await page.waitForTimeout(220);

  const scaleSql = await centerOf(page, `[data-scale-id="ag-sql"]`);
  await page.mouse.move(scaleSql.x, scaleSql.y, { steps: 7 });
  await page.mouse.click(scaleSql.x, scaleSql.y);
  await page.waitForTimeout(420);

  const depFilter = await centerOf(page, `.filter-chip[data-log-filter="DEPLOY"]`);
  await page.mouse.move(depFilter.x, depFilter.y, { steps: 7 });
  await page.mouse.click(depFilter.x, depFilter.y);
  await page.waitForTimeout(480);

  const allFilter = await centerOf(page, `.filter-chip[data-log-filter="ALL"]`);
  await page.mouse.move(allFilter.x, allFilter.y, { steps: 6 });
  await page.mouse.click(allFilter.x, allFilter.y);
  await page.waitForTimeout(260);

  // Acto 4: Subir al centro de comando, probar acento Índigo + Modo Comando Nocturno
  await smoothScrollTo(page, 0, 520);
  const indDot = await centerOf(page, `.accent-dot[data-acento-id="indigo"]`);
  await page.mouse.move(indDot.x, indDot.y, { steps: 7 });
  await page.mouse.click(indDot.x, indDot.y);
  await page.waitForTimeout(260);

  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 7 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(950);

  // Acto 5: Restaurar Cian Telemetría + Día Técnico para loop limpio
  const cianDot = await centerOf(page, `.accent-dot[data-acento-id="cian"]`);
  await page.mouse.move(cianDot.x, cianDot.y, { steps: 6 });
  await page.mouse.click(cianDot.x, cianDot.y);
  await page.waitForTimeout(160);
  const themeBack = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBack.x, themeBack.y, { steps: 6 });
  await page.mouse.click(themeBack.x, themeBack.y);
  await page.mouse.move(640, 320, { steps: 10 });
  await page.waitForTimeout(550);
}

async function choreographRetailPosWarm(page) {
  // Acto 1: Tocar Tarta Pistacho y Hogaza Masa Madre -> animación física volando a la comanda
  await page.waitForTimeout(260);
  for (const pid of ["p-tart", "p-sourdough"]) {
    const card = await centerOf(page, `[data-product-id="${pid}"]`);
    await page.mouse.move(card.x, card.y, { steps: 8 });
    await page.mouse.click(card.x, card.y);
    await page.waitForTimeout(560);
  }

  // Acto 2: Encuadrar comanda completa, elegir pago QR y Cobrar -> Ticket Digital Animado #1048
  await smoothScrollTo(page, 190, 340);
  await page.waitForTimeout(160);
  const qrBtn = await centerOf(page, `.pay-btn[data-pay="QR"]`);
  await page.mouse.move(qrBtn.x, qrBtn.y, { steps: 7 });
  await page.mouse.click(qrBtn.x, qrBtn.y);
  await page.waitForTimeout(260);

  const payNow = await centerOf(page, "#checkoutBtn");
  await page.mouse.move(payNow.x, payNow.y, { steps: 7 });
  await page.mouse.click(payNow.x, payNow.y);
  await page.waitForTimeout(820);

  const closeRec = await centerOf(page, "#closeReceiptBtn");
  await page.mouse.move(closeRec.x, closeRec.y, { steps: 6 });
  await page.mouse.click(closeRec.x, closeRec.y);
  await page.waitForTimeout(300);

  // Acto 3: Volver arriba, Hornear lote (+6 u. stock) + cambiar a paleta Matcha Botánico
  await smoothScrollTo(page, 0, 320);
  await page.waitForTimeout(160);
  const bake = await centerOf(page, "#bakeBatchBtn");
  await page.mouse.move(bake.x, bake.y, { steps: 7 });
  await page.mouse.click(bake.x, bake.y);
  await page.waitForTimeout(520);

  const matcha = await centerOf(page, `.pal-dot[data-pal-id="matcha"]`);
  await page.mouse.move(matcha.x, matcha.y, { steps: 7 });
  await page.mouse.click(matcha.x, matcha.y);
  await page.waitForTimeout(320);

  // Acto 4: Bajar para ver Ventas por Hora + Ticket #1048 recién emitido
  await smoothScrollTo(page, await sectionScrollY(page, "hourlySection", 110), 540);
  await page.waitForTimeout(780);

  // Acto 5: Subir al obrador, probar Modo Café Noche y volver a Terracota + Día
  await smoothScrollTo(page, 0, 540);
  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 7 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(880);

  const terra = await centerOf(page, `.pal-dot[data-pal-id="terracota"]`);
  await page.mouse.move(terra.x, terra.y, { steps: 6 });
  await page.mouse.click(terra.x, terra.y);
  await page.waitForTimeout(160);

  const themeBack = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBack.x, themeBack.y, { steps: 6 });
  await page.mouse.click(themeBack.x, themeBack.y);
  await page.mouse.move(640, 320, { steps: 10 });
  await page.waitForTimeout(540);
}

async function choreographLogisticsTracking(page) {
  // Acto 1: Activar "Ruta rápida (-7m)" para ver el GPS recalcular por Blvd. Norte evitando tráfico ámbar
  await page.waitForTimeout(450);
  const optBtn = await centerOf(page, "#optimizeRouteBtn");
  await page.mouse.move(optBtn.x, optBtn.y, { steps: 8 });
  await page.mouse.click(optBtn.x, optBtn.y);
  await page.waitForTimeout(820);

  // Acto 2: Avanzar tramo (#RV-4091 -> Última Milla 80% -> Confirmar Entrega 100%) girando por calles reales
  const adv1 = await centerOf(page, "#advanceStepBtn");
  await page.mouse.move(adv1.x, adv1.y, { steps: 7 });
  await page.mouse.click(adv1.x, adv1.y);
  await page.waitForTimeout(860);

  const adv2 = await centerOf(page, "#advanceStepBtn");
  await page.mouse.move(adv2.x, adv2.y, { steps: 6 });
  await page.mouse.click(adv2.x, adv2.y);
  await page.waitForTimeout(920);

  // Acto 3: Enfocar envío #RV-4093 (Café Sierra) con tráfico + abrir Vista Cliente
  const ship3 = await centerOf(page, `[data-ship-id="rv-4093"]`);
  await page.mouse.move(ship3.x, ship3.y, { steps: 7 });
  await page.mouse.click(ship3.x, ship3.y);
  await page.waitForTimeout(540);

  const clientBtn = await centerOf(page, `.view-btn[data-view="client"]`);
  await page.mouse.move(clientBtn.x, clientBtn.y, { steps: 7 });
  await page.mouse.click(clientBtn.x, clientBtn.y);
  await page.waitForTimeout(660);

  // Acto 4: Paleta Esmeralda Express + Modo Noche Radar (mapa GPS nocturno completo)
  const esmDot = await centerOf(page, `.route-dot[data-ruta-id="esmeralda"]`);
  await page.mouse.move(esmDot.x, esmDot.y, { steps: 6 });
  await page.mouse.click(esmDot.x, esmDot.y);
  await page.waitForTimeout(240);

  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 7 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(960);

  // Acto 5: Restaurar Vista Despacho + Cobalto + Día Cartográfico para loop limpio
  const dispBtn = await centerOf(page, `.view-btn[data-view="dispatch"]`);
  await page.mouse.move(dispBtn.x, dispBtn.y, { steps: 6 });
  await page.mouse.click(dispBtn.x, dispBtn.y);
  const cobDot = await centerOf(page, `.route-dot[data-ruta-id="cobalto"]`);
  await page.mouse.move(cobDot.x, cobDot.y, { steps: 6 });
  await page.mouse.click(cobDot.x, cobDot.y);
  await page.waitForTimeout(160);
  const themeBack = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBack.x, themeBack.y, { steps: 6 });
  await page.mouse.click(themeBack.x, themeBack.y);
  await page.mouse.move(640, 320, { steps: 10 });
  await page.waitForTimeout(540);
}

async function choreographInteractiveSandbox(page) {
  // Acto 1: Ejecutar flujo en Escenario Normal -> paquetes luminosos viajando por los 3 cables SVG
  await page.waitForTimeout(260);
  const runBtn = await centerOf(page, "#runFlowBtn");
  await page.mouse.move(runBtn.x, runBtn.y, { steps: 8 });
  await page.mouse.click(runBtn.x, runBtn.y);
  await page.waitForTimeout(1950);

  // Acto 2: Cambiar a "Riesgo Alto" y ejecutar -> bloqueo 403 en vivo en Filtro Antifraude IA
  const fraudTab = await centerOf(page, `.scen-btn[data-scen="fraud"]`);
  await page.mouse.move(fraudTab.x, fraudTab.y, { steps: 7 });
  await page.mouse.click(fraudTab.x, fraudTab.y);
  await page.waitForTimeout(260);

  await page.mouse.move(runBtn.x, runBtn.y, { steps: 7 });
  await page.mouse.click(runBtn.x, runBtn.y);
  await page.waitForTimeout(1100);

  // Acto 3: Bajar al Inspector + Consola -> cambiar pestañas Waterfall -> cURL -> JSON
  await smoothScrollTo(page, await sectionScrollY(page, "outputSection", 96), 500);
  await page.waitForTimeout(220);

  for (const tab of ["waterfall", "curl", "json"]) {
    const tBtn = await centerOf(page, `.out-tab[data-out-tab="${tab}"]`);
    await page.mouse.move(tBtn.x, tBtn.y, { steps: 6 });
    await page.mouse.click(tBtn.x, tBtn.y);
    await page.waitForTimeout(480);
  }

  // Acto 4: Subir, elegir VIP Express + Esmeralda API + Modo Laboratorio Oscuro + Ejecutar en vivo
  await smoothScrollTo(page, 0, 500);
  const vipTab = await centerOf(page, `.scen-btn[data-scen="vip"]`);
  await page.mouse.move(vipTab.x, vipTab.y, { steps: 6 });
  await page.mouse.click(vipTab.x, vipTab.y);
  const esmDot = await centerOf(page, `.lab-dot[data-lab-id="esmeralda"]`);
  await page.mouse.move(esmDot.x, esmDot.y, { steps: 6 });
  await page.mouse.click(esmDot.x, esmDot.y);

  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 6 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(280);

  const runDark = await centerOf(page, "#runFlowBtn");
  await page.mouse.move(runDark.x, runDark.y, { steps: 6 });
  await page.mouse.click(runDark.x, runDark.y);
  await page.waitForTimeout(1900);

  // Acto 5: Restaurar Escenario Normal + Violeta Prisma + Estudio Claro para loop limpio
  const normTab = await centerOf(page, `.scen-btn[data-scen="normal"]`);
  await page.mouse.move(normTab.x, normTab.y, { steps: 6 });
  await page.mouse.click(normTab.x, normTab.y);
  const vioDot = await centerOf(page, `.lab-dot[data-lab-id="violeta"]`);
  await page.mouse.move(vioDot.x, vioDot.y, { steps: 6 });
  await page.mouse.click(vioDot.x, vioDot.y);
  await page.waitForTimeout(140);
  const themeBack = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBack.x, themeBack.y, { steps: 6 });
  await page.mouse.click(themeBack.x, themeBack.y);
  await page.mouse.move(640, 320, { steps: 10 });
  await page.waitForTimeout(540);
}

async function choreographShowcase(page) {
  // Acto 1: Cambiar video destacado en el reproductor Cinema (04 Thematic -> 11 Logistics GPS)
  await page.waitForTimeout(450);
  for (const idx of [4, 11]) {
    const pill = await centerOf(page, `.c-pill:nth-child(${idx})`);
    await page.mouse.move(pill.x, pill.y, { steps: 7 });
    await page.mouse.click(pill.x, pill.y);
    await page.waitForTimeout(680);
  }

  // Acto 2: Bajar a la Galería de 12 Estilos y probar el Dock elástico (Dashboards -> Todos)
  await smoothScrollTo(page, await sectionScrollY(page, "galeria", 92), 540);
  await page.waitForTimeout(260);
  for (const cat of ["dashboard", "all"]) {
    const btn = await centerOf(page, `.dock-btn[data-cat="${cat}"]`);
    await page.mouse.move(btn.x, btn.y, { steps: 7 });
    await page.mouse.click(btn.x, btn.y);
    await page.waitForTimeout(580);
  }

  // Acto 3: Hover sobre una tarjeta para disparar su video HD en vivo
  const firstCard = await centerOf(page, `.style-card[data-style-id="01-chromatic-motion"]`);
  await page.mouse.move(firstCard.x, firstCard.y, { steps: 8 });
  await page.waitForTimeout(760);

  // Acto 4: Bajar al generador Client Brand Adapter -> cambiar color de marca
  await smoothScrollTo(page, await sectionScrollY(page, "adaptador", 92), 560);
  await page.waitForTimeout(260);
  const sw = await centerOf(page, `.swatch-btn[data-hex="#059669"]`);
  await page.mouse.move(sw.x, sw.y, { steps: 7 });
  await page.mouse.click(sw.x, sw.y);
  await page.waitForTimeout(580);

  // Acto 5: Subir al Hero, probar Modo Noche y volver a Día para loop limpio
  await smoothScrollTo(page, 0, 560);
  const themeBtn = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBtn.x, themeBtn.y, { steps: 7 });
  await page.mouse.click(themeBtn.x, themeBtn.y);
  await page.waitForTimeout(850);

  const p1 = await centerOf(page, `.c-pill:nth-child(1)`);
  await page.mouse.move(p1.x, p1.y, { steps: 6 });
  await page.mouse.click(p1.x, p1.y);
  const themeBack = await centerOf(page, "#themeToggleBtn");
  await page.mouse.move(themeBack.x, themeBack.y, { steps: 6 });
  await page.mouse.click(themeBack.x, themeBack.y);
  await page.mouse.move(640, 320, { steps: 10 });
  await page.waitForTimeout(500);
}

const CHOREOGRAPHIES = {
  "01-chromatic-motion": choreographChromaticMotion,
  "02-corporate-precision": choreographCorporatePrecision,
  "03-luxury-editorial": choreographLuxuryEditorial,
  "04-thematic-realism": choreographThematicRealism,
  "05-kinetic-sport": choreographKineticSport,
  "06-playful-animated-studio": choreographPlayfulStudio,
  "07-fintech-cash-flow": choreographFintechCashFlow,
  "08-sales-crm-solar": choreographSalesCrmSolar,
  "09-ai-devops-command": choreographAiDevopsCommand,
  "10-retail-pos-warm": choreographRetailPosWarm,
  "11-logistics-order-tracking": choreographLogisticsTracking,
  "12-interactive-software-sandbox": choreographInteractiveSandbox,
  "showcase": choreographShowcase,
};

const runChoreography = CHOREOGRAPHIES[styleId];
if (!runChoreography) {
  throw new Error(`No hay coreografía definida para '${styleId}'. Disponibles: ${Object.keys(CHOREOGRAPHIES).join(", ")}`);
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

  await runChoreography(page);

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

const outMp4 = path.join(mediaDir, "demo.mp4");
const outWebm = path.join(mediaDir, "demo.webm");
const outGif = path.join(mediaDir, "demo-preview.gif");
const palettePng = path.join(tmpDir, "palette.png");

console.log(`[record] Transcodificando MP4 (${styleId})...`);
execFileSync(
  ffmpegPath,
  [
    "-y", "-ss", "0.55", "-i", rawVideoPath,
    "-c:v", "libx264", "-preset", "medium", "-crf", "21",
    "-pix_fmt", "yuv420p", "-r", "30", "-movflags", "+faststart", "-an",
    outMp4,
  ],
  { stdio: "inherit" }
);

console.log(`[record] Transcodificando WebM (${styleId})...`);
execFileSync(
  ffmpegPath,
  [
    "-y", "-ss", "0.55", "-i", rawVideoPath,
    "-c:v", "libvpx-vp9", "-crf", "32", "-b:v", "0",
    "-deadline", "good", "-cpu-used", "4", "-r", "30", "-an",
    outWebm,
  ],
  { stdio: "inherit" }
);

console.log(`[record] Generando GIF optimizado (${styleId})...`);
execFileSync(
  ffmpegPath,
  [
    "-y", "-ss", "0.55", "-i", rawVideoPath,
    "-vf", "fps=12,scale=780:-1:flags=lanczos,palettegen=max_colors=112:stats_mode=diff",
    palettePng,
  ],
  { stdio: "inherit" }
);

execFileSync(
  ffmpegPath,
  [
    "-y", "-ss", "0.55", "-i", rawVideoPath, "-i", palettePng,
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
