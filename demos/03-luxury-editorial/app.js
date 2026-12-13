// OpenDev UI Studio — Demo Estilo #3: Luxury Editorial

const FINISHES = {
  champan: { label: "Champán", badge: "CHAMPÁN CEPILLADO", rgb: [176, 141, 87], bright: [230, 207, 168] },
  titanio: { label: "Titanio", badge: "TITANIO SATINADO", rgb: [148, 163, 184], bright: [238, 242, 246] },
  zafiro: { label: "Zafiro", badge: "ZAFIRO PROFUNDO", rgb: [66, 118, 214], bright: [147, 197, 253] },
  esmeralda: { label: "Esmeralda", badge: "ESMERALDA MINERAL", rgb: [39, 138, 104], bright: [110, 231, 183] },
};

const CHAPTERS = [
  { num: "LÁMINA 01 / 04", caption: "Cáusticas radiales y retícula de foco especular" },
  { num: "LÁMINA 02 / 04", caption: "Proporción áurea y retícula tipográfica suiza" },
  { num: "LÁMINA 03 / 04", caption: "Arcos armónicos con amortiguación silenciosa" },
  { num: "LÁMINA 04 / 04", caption: "Facetas metálicas y refracción dual Marfil / Obsidiana" },
];

const state = {
  edicion: "marfil",
  acabado: "champan",
  chapter: 0,
  reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};

const rgba = (rgb, a) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
const getFinish = () => FINISHES[state.acabado] || FINISHES.champan;

/* ==========================================================================
   1. Ediciones Marfil/Obsidiana + 4 Acabados Metálicos
   ========================================================================== */
function initEditionAndFinishes() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("editionToggleBtn");
  const toggleLabel = document.getElementById("editionToggleLabel");
  const heroBtn = document.getElementById("heroEditionBtn");
  const metaLabel = document.getElementById("editionMetaLabel");
  const finishBadge = document.getElementById("finishBadge");
  const finishChips = Array.from(document.querySelectorAll(".finish-chip"));

  function sync() {
    html.dataset.edicion = state.edicion;
    html.dataset.acabado = state.acabado;
    const isObs = state.edicion === "obsidiana";
    const fin = getFinish();

    if (toggleLabel) toggleLabel.textContent = isObs ? "Marfil" : "Obsidiana";
    if (heroBtn) heroBtn.querySelector("span").textContent = isObs ? "Volver a Marfil" : "Cambiar a Obsidiana";
    if (metaLabel) {
      metaLabel.textContent = `EDICIÓN N° 03 · ${isObs ? "OBSIDIANA ESTUDIO" : "MARFIL GALERÍA"} · ${fin.label.toUpperCase()}`;
    }
    if (finishBadge) finishBadge.textContent = fin.badge;

    finishChips.forEach((c) => c.classList.toggle("is-active", c.dataset.finish === state.acabado));
    try {
      localStorage.setItem("opendev-lux-edicion", state.edicion);
      localStorage.setItem("opendev-lux-acabado", state.acabado);
    } catch {}
  }

  const flipEdition = () => {
    state.edicion = state.edicion === "marfil" ? "obsidiana" : "marfil";
    sync();
  };

  toggleBtn?.addEventListener("click", flipEdition);
  heroBtn?.addEventListener("click", flipEdition);
  finishChips.forEach((c) =>
    c.addEventListener("click", () => {
      state.acabado = c.dataset.finish || "champan";
      sync();
    })
  );

  try {
    const e = localStorage.getItem("opendev-lux-edicion");
    const a = localStorage.getItem("opendev-lux-acabado");
    if (e === "marfil" || e === "obsidiana") state.edicion = e;
    if (a && FINISHES[a]) state.acabado = a;
  } catch {}

  sync();
}

/* ==========================================================================
   Utilidad HiDPI Canvas con IntersectionObserver (DPR ≤ 2)
   ========================================================================== */
function createViewportCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let size = { w: 500, h: 380 };
  let visible = true;
  let dirty = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    size.w = Math.max(200, Math.floor(rect.width));
    size.h = Math.max(200, Math.floor(rect.height));
    canvas.width = Math.floor(size.w * dpr);
    canvas.height = Math.floor(size.h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dirty = true;
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: "120px" });
    io.observe(canvas);
  }
  resize();
  return {
    ctx,
    getSize: () => size,
    shouldDraw: () => {
      if (visible || dirty) {
        dirty = false;
        return true;
      }
      return false;
    },
  };
}

/* ==========================================================================
   2. Escenario Spotlight Cinematográfico (Luz Especular Reactiva al Cursor)
   ========================================================================== */
function initSpotlightCanvas() {
  const canvas = document.getElementById("spotlightCanvas");
  const stage = document.getElementById("spotlightStage");
  const angleOut = document.getElementById("lightAngleReadout");
  if (!canvas || !stage) return;

  const setup = createViewportCanvas(canvas);
  if (!setup) return;

  const pointer = { active: false, tx: 300, ty: 180, lx: 300, ly: 180 };

  stage.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.active = true;
    pointer.tx = e.clientX - r.left;
    pointer.ty = e.clientY - r.top;
  });

  stage.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  function draw(ts) {
    if (!setup.shouldDraw()) {
      requestAnimationFrame(draw);
      return;
    }

    const t = ts * 0.001;
    const { ctx } = setup;
    const { w, h } = setup.getSize();
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = Math.min(w, h) * 0.34;
    const fin = getFinish();

    if (!pointer.active) {
      pointer.tx = cx + Math.cos(t * 0.65) * (R * 1.15);
      pointer.ty = cy + Math.sin(t * 0.9) * (R * 0.78);
    }

    pointer.lx += (pointer.tx - pointer.lx) * 0.09;
    pointer.ly += (pointer.ty - pointer.ly) * 0.09;

    const specAngle = Math.atan2(pointer.ly - cy, pointer.lx - cx);
    if (angleOut) {
      const deg = ((Math.round((specAngle * 180) / Math.PI) % 360) + 360) % 360;
      angleOut.textContent = `AZIMUT ${deg}°`;
    }

    ctx.clearRect(0, 0, w, h);

    // Halo spotlight ambiental siguiendo la fuente de luz
    const spot = ctx.createRadialGradient(pointer.lx, pointer.ly, 8, pointer.lx, pointer.ly, R * 2.1);
    spot.addColorStop(0, rgba(fin.bright, 0.3));
    spot.addColorStop(0.45, rgba(fin.rgb, 0.12));
    spot.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, w, h);

    // Retícula arquitectónica fina
    ctx.strokeStyle = "rgba(243, 239, 230, 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - R * 1.48, cy);
    ctx.lineTo(cx + R * 1.48, cy);
    ctx.moveTo(cx, cy - R * 1.32);
    ctx.lineTo(cx, cy + R * 1.32);
    ctx.stroke();

    // Anillo exterior de calibración (60 marcas)
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const major = i % 5 === 0;
      const r1 = R * 1.12;
      const r2 = r1 + (major ? 10 : 5);
      ctx.strokeStyle = major ? rgba(fin.bright, 0.65) : "rgba(243, 239, 230, 0.18)";
      ctx.lineWidth = major ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Bisel metálico con reflexión especular cónica girada hacia la luz
    const bezelGrad = ctx.createConicGradient(specAngle, cx, cy);
    bezelGrad.addColorStop(0, rgba(fin.bright, 0.98));
    bezelGrad.addColorStop(0.18, rgba(fin.rgb, 0.45));
    bezelGrad.addColorStop(0.46, "rgba(24, 24, 30, 0.9)");
    bezelGrad.addColorStop(0.72, rgba(fin.rgb, 0.55));
    bezelGrad.addColorStop(0.92, rgba(fin.bright, 0.92));
    bezelGrad.addColorStop(1, rgba(fin.bright, 0.98));

    ctx.fillStyle = bezelGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    // Esfera interior cepillada obsidiana
    const dialGrad = ctx.createRadialGradient(
      cx + Math.cos(specAngle) * (R * 0.25),
      cy + Math.sin(specAngle) * (R * 0.25),
      R * 0.05,
      cx,
      cy,
      R * 0.88
    );
    dialGrad.addColorStop(0, "#1d1d24");
    dialGrad.addColorStop(0.6, "#101014");
    dialGrad.addColorStop(1, "#070709");

    ctx.fillStyle = dialGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.86, 0, Math.PI * 2);
    ctx.fill();

    // Anillos concéntricos internos
    [0.64, 0.4].forEach((f, idx) => {
      ctx.strokeStyle = idx === 0 ? rgba(fin.bright, 0.28) : rgba(fin.rgb, 0.34);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, R * f, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Aguja de precisión + contrapeso siguiendo levemente el tiempo
    const sweep = -Math.PI / 3 + Math.sin(t * 0.45) * 0.28;
    ctx.strokeStyle = rgba(fin.bright, 0.95);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(sweep) * (R * 0.22), cy - Math.sin(sweep) * (R * 0.22));
    ctx.lineTo(cx + Math.cos(sweep) * (R * 0.68), cy + Math.sin(sweep) * (R * 0.68));
    ctx.stroke();

    // Núcleo pulido
    ctx.fillStyle = rgba(fin.bright, 1);
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#09090B";
    ctx.beginPath();
    ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
    ctx.fill();

    if (!state.reducedMotion) requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. Índice Editorial + Visor de Láminas Arquitectónicas
   ========================================================================== */
function initChaptersAndPlate() {
  const rows = Array.from(document.querySelectorAll(".chapter-row"));
  const plateNum = document.getElementById("plateNumber");
  const plateCap = document.getElementById("plateCaption");
  const canvas = document.getElementById("chapterCanvas");
  if (!canvas) return;

  const setup = createViewportCanvas(canvas);
  if (!setup) return;

  function setChapter(idx) {
    state.chapter = idx;
    rows.forEach((r, i) => {
      const active = i === idx;
      r.classList.toggle("is-active", active);
      r.setAttribute("aria-selected", String(active));
    });
    const meta = CHAPTERS[idx];
    if (meta && plateNum) plateNum.textContent = meta.num;
    if (meta && plateCap) plateCap.textContent = meta.caption;
  }

  rows.forEach((r, idx) => {
    r.addEventListener("click", () => setChapter(idx));
    r.addEventListener("mouseenter", () => setChapter(idx));
  });

  function drawPlate(ts) {
    if (!setup.shouldDraw()) {
      requestAnimationFrame(drawPlate);
      return;
    }

    const t = ts * 0.001;
    const { ctx } = setup;
    const { w, h } = setup.getSize();
    const cx = w * 0.5;
    const cy = h * 0.5;
    const fin = getFinish();

    ctx.clearRect(0, 0, w, h);

    // Resplandor base sutil
    const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(w, h) * 0.6);
    glow.addColorStop(0, rgba(fin.bright, 0.2));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    if (state.chapter === 0) {
      // 01: Cáusticas radiales y anillos de luz
      for (let i = 0; i < 8; i++) {
        const a = t * 0.35 + (i * Math.PI) / 4;
        const ox = cx + Math.cos(a) * 26;
        const oy = cy + Math.sin(a) * 18;
        ctx.strokeStyle = rgba(i % 2 === 0 ? fin.bright : fin.rgb, 0.32);
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(ox, oy, 64 + i * 13, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (state.chapter === 1) {
      // 02: Proporción áurea y retícula suiza
      const box = Math.min(w, h) * 0.66;
      ctx.strokeStyle = rgba(fin.bright, 0.45);
      ctx.lineWidth = 1.2;
      ctx.strokeRect(cx - box * 0.5, cy - box * 0.38, box, box * 0.76);
      ctx.strokeStyle = rgba(fin.rgb, 0.55);
      ctx.beginPath();
      ctx.moveTo(cx - box * 0.5 + box * 0.618, cy - box * 0.38);
      ctx.lineTo(cx - box * 0.5 + box * 0.618, cy + box * 0.38);
      ctx.stroke();
      ctx.strokeStyle = rgba(fin.bright, 0.85);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx + box * 0.118, cy, box * 0.38, Math.PI, Math.PI * 2 + Math.sin(t) * 0.15);
      ctx.stroke();
    } else if (state.chapter === 2) {
      // 03: Arcos armónicos silenciosos
      for (let i = 0; i < 7; i++) {
        const r = 38 + i * 20;
        const start = t * (0.28 + i * 0.04) * (i % 2 === 0 ? 1 : -1);
        ctx.strokeStyle = rgba(i % 2 === 0 ? fin.bright : fin.rgb, 0.25 + i * 0.08);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, start, start + Math.PI * 0.85);
        ctx.stroke();
      }
    } else {
      // 04: Facetas metálicas geométricas
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.22);
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = rgba(i % 2 === 0 ? fin.bright : fin.rgb, 0.58);
        ctx.lineWidth = 1.4;
        ctx.strokeRect(-78, -78, 156, 156);
      }
      ctx.restore();
    }

    ctx.fillStyle = rgba(fin.bright, 0.92);
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    if (!state.reducedMotion) requestAnimationFrame(drawPlate);
  }

  requestAnimationFrame(drawPlate);
}

/* ==========================================================================
   4. Comparador Interactivo de Cortina (Marfil vs Obsidiana)
   ========================================================================== */
function initCurtainCompare() {
  const container = document.getElementById("curtainCompare");
  const handle = document.getElementById("curtainHandle");
  const presets = Array.from(document.querySelectorAll(".preset-btn"));
  if (!container || !handle) return;

  let dragging = false;

  function setSplit(pct) {
    const clamped = Math.max(12, Math.min(88, pct));
    container.style.setProperty("--split", `${clamped.toFixed(1)}%`);
    handle.setAttribute("aria-valuenow", String(Math.round(clamped)));
    presets.forEach((b) => b.classList.toggle("is-active", Math.abs(Number(b.dataset.split) - clamped) < 6));
  }

  function updateFromClientX(clientX) {
    const rect = container.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    setSplit(pct);
  }

  container.addEventListener("pointerdown", (e) => {
    dragging = true;
    updateFromClientX(e.clientX);
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
  });

  handle.addEventListener("keydown", (e) => {
    const cur = Number(handle.getAttribute("aria-valuenow") || 52);
    if (e.key === "ArrowLeft") setSplit(cur - 5);
    if (e.key === "ArrowRight") setSplit(cur + 5);
  });

  presets.forEach((btn) => btn.addEventListener("click", () => setSplit(Number(btn.dataset.split || 52))));
}

/* ==========================================================================
   5. Botones Magnéticos + Reveal Seguro + Copiar Comando
   ========================================================================== */
function initExtras() {
  if (!state.reducedMotion) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.12;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  }
  setTimeout(() => reveals.forEach((el) => el.classList.add("is-visible")), 500);

  const copyBtn = document.getElementById("copyBtn");
  const cmd = document.getElementById("installCmd");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cmd?.textContent.trim() || "");
      copyBtn.textContent = "Copiado";
      setTimeout(() => { copyBtn.textContent = "Copiar"; }, 1600);
    } catch {
      copyBtn.textContent = "Listo";
      setTimeout(() => { copyBtn.textContent = "Copiar"; }, 1200);
    }
  });
}

initEditionAndFinishes();
initSpotlightCanvas();
initChaptersAndPlate();
initCurtainCompare();
initExtras();
