// OpenDev UI Studio — Demo Estilo #2: Corporate Precision

const ACCENTS = {
  esmeralda: { label: "Esmeralda", hex: "#059669", hex2: "#0891B2", rgb: [16, 185, 129], rgb2: [34, 211, 238] },
  indigo: { label: "Índigo", hex: "#4F46E5", hex2: "#2563EB", rgb: [129, 140, 248], rgb2: [56, 189, 248] },
  cian: { label: "Cian", hex: "#0284C7", hex2: "#06B6D4", rgb: [56, 189, 248], rgb2: [52, 211, 153] },
  coral: { label: "Coral", hex: "#E11D48", hex2: "#F97316", rgb: [251, 113, 133], rgb2: [251, 146, 60] },
  lima: { label: "Lima", hex: "#65A30D", hex2: "#10B981", rgb: [163, 230, 53], rgb2: [52, 211, 153] },
};

const state = {
  tema: "claro",
  acento: "esmeralda",
  reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};

function rgba(rgb, alpha) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

function getAccent() {
  return ACCENTS[state.acento] || ACCENTS.esmeralda;
}

/* ==========================================================================
   1. Sistema Dual Día/Noche + 5 Acentos Ejecutivos
   ========================================================================== */
function initThemeAndAccents() {
  const html = document.documentElement;
  const modeBtn = document.getElementById("themeModeBtn");
  const modeText = document.getElementById("themeModeText");
  const modeIcon = document.getElementById("themeModeIcon");
  const heroToggle = document.getElementById("heroToggleTheme");
  const configReadout = document.getElementById("activeConfigReadout");
  const fieldAccentName = document.getElementById("fieldAccentName");
  const accentBtns = Array.from(document.querySelectorAll(".accent-btn"));
  const quickBtns = Array.from(document.querySelectorAll(".mini-pill-btn"));

  const sunSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  function syncUI() {
    html.dataset.tema = state.tema;
    html.dataset.acento = state.acento;
    const isDark = state.tema === "oscuro";
    const acc = getAccent();

    if (modeText) modeText.textContent = isDark ? "Día" : "Noche";
    if (modeIcon) modeIcon.innerHTML = isDark ? sunSvg : moonSvg;
    if (heroToggle) heroToggle.querySelector("span").textContent = isDark ? "Volver a Modo Día" : "Probar Modo Noche";
    if (configReadout) configReadout.textContent = `${isDark ? "Noche" : "Día"} · ${acc.label}`;
    if (fieldAccentName) fieldAccentName.textContent = acc.label;

    accentBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.acentoId === state.acento));
    quickBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.quickAcento === state.acento));

    try {
      localStorage.setItem("opendev-corp-tema", state.tema);
      localStorage.setItem("opendev-corp-acento", state.acento);
    } catch {}
  }

  function toggleTema() {
    state.tema = state.tema === "claro" ? "oscuro" : "claro";
    syncUI();
  }

  function setAcento(id) {
    if (!ACCENTS[id]) return;
    state.acento = id;
    syncUI();
  }

  modeBtn?.addEventListener("click", toggleTema);
  heroToggle?.addEventListener("click", toggleTema);
  accentBtns.forEach((b) => b.addEventListener("click", () => setAcento(b.dataset.acentoId)));
  quickBtns.forEach((b) => b.addEventListener("click", () => setAcento(b.dataset.quickAcento)));

  try {
    const savedT = localStorage.getItem("opendev-corp-tema");
    const savedA = localStorage.getItem("opendev-corp-acento");
    if (savedT === "claro" || savedT === "oscuro") state.tema = savedT;
    if (savedA && ACCENTS[savedA]) state.acento = savedA;
  } catch {}

  syncUI();
}

/* ==========================================================================
   Utilidad de canvas HiDPI (DPR limitado a 2)
   ========================================================================== */
function setupHiDPICanvas(canvas, onResize) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let size = { w: 400, h: 200 };
  let visible = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    size.w = Math.max(120, Math.floor(rect.width));
    size.h = Math.max(120, Math.floor(rect.height));
    canvas.width = Math.floor(size.w * dpr);
    canvas.height = Math.floor(size.h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    onResize?.(size.w, size.h);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    io.observe(canvas);
  }
  resize();
  return { ctx, getSize: () => size, isVisible: () => visible };
}

/* ==========================================================================
   2. Constelación de Nodos + 3 Elipses Orbitales con Repulsión en Hero
   ========================================================================== */
function initHeroConstellation() {
  const canvas = document.getElementById("constellationCanvas");
  const stage = document.getElementById("heroStage");
  if (!canvas || !stage) return;

  let nodes = [];
  const mouse = { active: false, x: 0, y: 0 };

  const setup = setupHiDPICanvas(canvas, (w, h) => {
    nodes = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.48,
      vy: (Math.random() - 0.5) * 0.48,
      r: 1.8 + (i % 3) * 0.7,
      primary: i % 2 === 0,
    }));
  });
  if (!setup) return;

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    mouse.active = true;
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });

  stage.addEventListener("pointerleave", () => {
    mouse.active = false;
  });

  function draw(ts) {
    if (!setup.isVisible()) {
      requestAnimationFrame(draw);
      return;
    }
    const t = ts * 0.001;
    const { ctx } = setup;
    const { w, h } = setup.getSize();
    const acc = getAccent();
    const isDark = state.tema === "oscuro";

    ctx.clearRect(0, 0, w, h);

    // 3 elipses orbitales sutiles girando en sentidos opuestos
    ctx.save();
    ctx.translate(w * 0.52, h * 0.5);
    [0, 1, 2].forEach((idx) => {
      ctx.save();
      ctx.rotate(t * (idx % 2 === 0 ? 0.08 : -0.06) + idx * 0.7);
      ctx.strokeStyle = rgba(idx === 1 ? acc.rgb2 : acc.rgb, isDark ? 0.14 : 0.12);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, 190 + idx * 110, 75 + idx * 45, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!state.reducedMotion) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 10 || a.x > w - 10) a.vx *= -1;
        if (a.y < 10 || a.y > h - 10) a.vy *= -1;
      }

      if (mouse.active) {
        const dxm = mouse.x - a.x;
        const dym = mouse.y - a.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 155 && distM > 1) {
          a.x -= (dxm / distM) * 0.58;
          a.y -= (dym / distM) * 0.58;
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * (isDark ? 0.28 : 0.22);
          ctx.strokeStyle = rgba(a.primary ? acc.rgb : acc.rgb2, alpha);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = rgba(a.primary ? acc.rgb : acc.rgb2, isDark ? 0.65 : 0.52);
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. Isotipo 3D Arrastrable con Proyección Perspectiva e Inercia
   ========================================================================== */
function initIsotype3D() {
  const canvas = document.getElementById("logo3dCanvas");
  const stage = document.getElementById("logo3dStage");
  const rotReadout = document.getElementById("rotReadout");
  if (!canvas || !stage) return;

  const setup = setupHiDPICanvas(canvas);
  if (!setup) return;

  let rotX = -0.28;
  let rotY = 0.42;
  let velX = 0;
  let velY = 0.009;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  const outerHex = [
    [0, -82], [71, -41], [71, 41], [0, 82], [-71, 41], [-71, -41],
  ];
  const innerDiamond = [
    [0, -40], [38, 0], [0, 40], [-38, 0],
  ];

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    stage.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotY += dx * 0.012;
    rotX += dy * 0.012;
    velY = dx * 0.0032;
    velX = dy * 0.0032;
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
    stage.classList.remove("is-dragging");
  });

  function project(x, y, z, w, h) {
    const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
    const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
    const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
    const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
    const fov = 290;
    const scale = fov / (fov + z2 + 125);
    return { x: w / 2 + x1 * scale, y: h / 2 + y2 * scale, z: z2 };
  }

  function drawPoly(ctx, pts, stroke, fill, lw) {
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }

  function draw() {
    if (!setup.isVisible()) {
      requestAnimationFrame(draw);
      return;
    }
    const { ctx } = setup;
    const { w, h } = setup.getSize();
    const acc = getAccent();

    if (!dragging && !state.reducedMotion) {
      rotY += velY;
      rotX += velX;
      velY = velY * 0.96 + 0.009 * 0.04;
      velX *= 0.94;
    }

    ctx.clearRect(0, 0, w, h);

    // Halo central sutil
    const glow = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 140);
    glow.addColorStop(0, rgba(acc.rgb, 0.24));
    glow.addColorStop(0.6, rgba(acc.rgb2, 0.08));
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    const front = outerHex.map(([x, y]) => project(x, y, 22, w, h));
    const back = outerHex.map(([x, y]) => project(x, y, -22, w, h));
    const mid = innerDiamond.map(([x, y]) => project(x, y, 0, w, h));

    // Aristas de profundidad
    ctx.strokeStyle = rgba(acc.rgb2, 0.45);
    ctx.lineWidth = 1.4;
    for (let i = 0; i < front.length; i++) {
      ctx.beginPath();
      ctx.moveTo(front[i].x, front[i].y);
      ctx.lineTo(back[i].x, back[i].y);
      ctx.stroke();
    }

    drawPoly(ctx, back, rgba(acc.rgb2, 0.62), rgba(acc.rgb2, 0.08), 1.8);
    drawPoly(ctx, mid, rgba(acc.rgb, 0.92), rgba(acc.rgb, 0.18), 2.1);
    drawPoly(ctx, front, rgba(acc.rgb, 1), rgba(acc.rgb, 0.12), 2.4);

    // Nodos en vértices frontales
    ctx.fillStyle = "#F8FAFC";
    front.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });

    const core = project(0, 0, 0, w, h);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(core.x, core.y, 6, 0, Math.PI * 2);
    ctx.fill();

    if (rotReadout) {
      const degX = Math.round(((rotX * 180) / Math.PI) % 360);
      const degY = Math.round(((rotY * 180) / Math.PI) % 360);
      rotReadout.textContent = `X:${degX}° · Y:${degY}°`;
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   4. Los 4 Micro-Canvases de Servicios (Pipeline, Orbital, Ondas, Radar)
   ========================================================================== */
function initServiceVisualizers() {
  const pipe = setupHiDPICanvas(document.getElementById("vizPipeline"));
  const orb = setupHiDPICanvas(document.getElementById("vizOrbital"));
  const wav = setupHiDPICanvas(document.getElementById("vizWaves"));
  const rad = setupHiDPICanvas(document.getElementById("vizRadar"));

  const radarBlips = [
    { ang: 0.7, dist: 0.46 },
    { ang: 2.1, dist: 0.72 },
    { ang: 3.8, dist: 0.58 },
    { ang: 5.2, dist: 0.36 },
  ];

  function drawAll(ts) {
    const t = ts * 0.001;
    const acc = getAccent();

    // 1. Pipeline de Flujo
    if (pipe && pipe.isVisible()) {
      const { ctx } = pipe;
      const { w, h } = pipe.getSize();
      ctx.clearRect(0, 0, w, h);

      const xs = [w * 0.18, w * 0.5, w * 0.82];
      const cy = h * 0.54;

      // Curva guía
      ctx.strokeStyle = rgba(acc.rgb2, 0.25);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xs[0], cy);
      ctx.lineTo(xs[2], cy);
      ctx.stroke();

      // Paquetes senoidales viajando
      for (let p = 0; p < 5; p++) {
        const prog = ((t * 0.26 + p * 0.2) % 1);
        const px = xs[0] + (xs[2] - xs[0]) * prog;
        const py = cy + Math.sin(prog * Math.PI * 4 + t * 2.4) * 14;
        ctx.fillStyle = rgba(p % 2 === 0 ? acc.rgb : acc.rgb2, 0.95);
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = rgba(acc.rgb, 0.22);
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3 nodos de proceso
      xs.forEach((nx, i) => {
        ctx.fillStyle = "#0F172A";
        ctx.strokeStyle = rgba(i === 1 ? acc.rgb : acc.rgb2, 0.95);
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(nx - 22, cy - 22, 44, 44, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#F8FAFC";
        ctx.beginPath();
        ctx.arc(nx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 2. Núcleo Orbital Multi-Satélite
    if (orb && orb.isVisible()) {
      const { ctx } = orb;
      const { w, h } = orb.getSize();
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.54;
      const r = Math.min(w, h) * 0.34;

      // Anillo punteado
      ctx.save();
      ctx.strokeStyle = rgba(acc.rgb2, 0.45);
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Pulso radial
      const pulse = (t * 0.55) % 1;
      ctx.strokeStyle = rgba(acc.rgb, (1 - pulse) * 0.5);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 18 + pulse * (r - 12), 0, Math.PI * 2);
      ctx.stroke();

      // 4 satélites
      for (let i = 0; i < 4; i++) {
        const ang = t * 0.8 + (i * Math.PI) / 2;
        const sx = cx + Math.cos(ang) * r;
        const sy = cy + Math.sin(ang) * r;

        ctx.strokeStyle = rgba(acc.rgb, 0.32);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = i % 2 === 0 ? rgba(acc.rgb, 1) : rgba(acc.rgb2, 1);
        ctx.beginPath();
        ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Núcleo central
      ctx.fillStyle = rgba(acc.rgb, 0.22);
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Ondas Isométricas de Expansión
    if (wav && wav.isVisible()) {
      const { ctx } = wav;
      const { w, h } = wav.getSize();
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.58;

      for (let i = 0; i < 6; i++) {
        const prog = ((t * 0.32 + i / 6) % 1);
        const rx = 28 + prog * Math.min(w * 0.38, 175);
        const ry = rx * 0.38;
        ctx.strokeStyle = rgba(i % 2 === 0 ? acc.rgb : acc.rgb2, (1 - prog) * 0.72);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Pila isométrica central (3 capas)
      for (let layer = 2; layer >= 0; layer--) {
        const ly = cy - layer * 10;
        ctx.fillStyle = layer === 0 ? rgba(acc.rgb, 0.9) : rgba(acc.rgb2, 0.45);
        ctx.strokeStyle = "#F8FAFC";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, ly - 14);
        ctx.lineTo(cx + 28, ly);
        ctx.lineTo(cx, ly + 14);
        ctx.lineTo(cx - 28, ly);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // 4. Radar con Haz Giratorio y Blips con Decaimiento
    if (rad && rad.isVisible()) {
      const { ctx } = rad;
      const { w, h } = rad.getSize();
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.54;
      const maxR = Math.min(w, h) * 0.38;

      // Anillos + ejes del radar
      [0.35, 0.68, 1].forEach((f) => {
        ctx.strokeStyle = rgba(acc.rgb2, 0.24);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
        ctx.stroke();
      });

      const beamAng = (t * 1.35) % (Math.PI * 2);

      // Sector de barrido
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(beamAng);
      const grad = ctx.createLinearGradient(0, 0, maxR, 0);
      grad.addColorStop(0, rgba(acc.rgb, 0.45));
      grad.addColorStop(1, rgba(acc.rgb2, 0.02));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -0.58, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = rgba(acc.rgb, 0.95);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(maxR, 0);
      ctx.stroke();
      ctx.restore();

      // Blips con decaimiento tras el paso del haz
      radarBlips.forEach((b) => {
        let diff = beamAng - b.ang;
        if (diff < 0) diff += Math.PI * 2;
        const glowAlpha = Math.max(0.14, 1 - diff / (Math.PI * 1.4));
        const bx = cx + Math.cos(b.ang) * (maxR * b.dist);
        const by = cy + Math.sin(b.ang) * (maxR * b.dist);

        ctx.fillStyle = rgba(acc.rgb, glowAlpha * 0.32);
        ctx.beginPath();
        ctx.arc(bx, by, 10 * glowAlpha, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = rgba(acc.rgb, glowAlpha);
        ctx.beginPath();
        ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    if (!state.reducedMotion) requestAnimationFrame(drawAll);
  }

  requestAnimationFrame(drawAll);
}

/* ==========================================================================
   5. Campo Magnético de Flechas Corporativo
   ========================================================================== */
function initMagneticField() {
  const canvas = document.getElementById("fieldCanvas");
  const stage = document.getElementById("fieldStage");
  const coords = document.getElementById("fieldCoords");
  if (!canvas || !stage) return;

  const setup = setupHiDPICanvas(canvas);
  if (!setup) return;

  const mouse = { activo: false, x: 300, y: 185 };

  stage.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.activo = true;
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    if (coords) coords.textContent = `X:${Math.round(mouse.x)} · Y:${Math.round(mouse.y)}`;
  });

  stage.addEventListener("pointerleave", () => {
    mouse.activo = false;
    if (coords) coords.textContent = "Auto · Lissajous";
  });

  function draw(ts) {
    if (!setup.isVisible()) {
      if (!state.reducedMotion) requestAnimationFrame(draw);
      return;
    }
    const t = ts * 0.001;
    const { ctx } = setup;
    const { w, h } = setup.getSize();
    const acc = getAccent();

    ctx.clearRect(0, 0, w, h);

    const tx = mouse.activo ? mouse.x : w * 0.5 + Math.cos(t) * (w * 0.28);
    const ty = mouse.activo ? mouse.y : h * 0.5 + Math.sin(t * 1.3) * (h * 0.24);
    const paso = 26;
    const cols = Math.floor((w - 24) / paso);
    const rows = Math.floor((h - 24) / paso);
    const offsetX = (w - (cols - 1) * paso) * 0.5;
    const offsetY = (h - (rows - 1) * paso) * 0.5;

    const halo = ctx.createRadialGradient(tx, ty, 4, tx, ty, 145);
    halo.addColorStop(0, rgba(acc.rgb, 0.25));
    halo.addColorStop(0.6, rgba(acc.rgb2, 0.08));
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = offsetX + c * paso;
        const y = offsetY + r * paso;
        const dx = tx - x;
        const dy = ty - y;
        const dist = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        const intensidad = Math.max(0, 1 - dist / 150);
        const len = 6.5 + intensidad * 7.8;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        ctx.strokeStyle =
          intensidad > 0.45
            ? rgba(acc.rgb, 0.45 + intensidad * 0.55)
            : rgba(acc.rgb2, 0.2 + intensidad * 0.55);
        ctx.lineWidth = 1.05 + intensidad * 1.15;
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.lineTo(len * 0.5, 0);
        ctx.lineTo(len * 0.14, -3);
        ctx.moveTo(len * 0.5, 0);
        ctx.lineTo(len * 0.14, 3);
        ctx.stroke();
        ctx.restore();
      }
    }

    if (!state.reducedMotion) requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   6. Botones Magnéticos + Reveal Seguro + Copiar Comando
   ========================================================================== */
function initExtras() {
  if (!state.reducedMotion) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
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

initThemeAndAccents();
initHeroConstellation();
initIsotype3D();
initServiceVisualizers();
initMagneticField();
initExtras();
