// OpenDev UI Studio — Demo Estilo #6: Playful Animated Studio (pulso.lab)

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   1. Paletas Lúdicas + Modo Rayos-X (Tecla X)
   ========================================================================== */
function initPalettesAndXray() {
  const html = document.documentElement;
  const inkBtns = Array.from(document.querySelectorAll(".ink-btn"));
  const xrayBtn = document.getElementById("xrayToggleBtn");
  const heroXrayBtn = document.getElementById("heroXrayBtn");
  const xrayStatus = document.getElementById("xrayStatusPill");
  const xrayBtnText = document.getElementById("xrayBtnText");

  function setTinta(id) {
    html.dataset.tinta = id;
    inkBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.tintaId === id));
    try { localStorage.setItem("opendev-playful-tinta", id); } catch {}
  }

  function syncXray(active) {
    html.classList.toggle("is-xray", active);
    xrayBtn?.setAttribute("aria-pressed", String(active));
    if (xrayBtnText) xrayBtnText.textContent = active ? "Salir X-Ray" : "Rayos-X";
    if (heroXrayBtn) heroXrayBtn.querySelector("span").textContent = active ? "Desactivar Rayos-X" : "Activar Rayos-X";
    if (xrayStatus) {
      xrayStatus.textContent = active
        ? "MODO RAYOS-X ACTIVO · WIREFRAME EN VIVO"
        : "PULSA LA TECLA [X] PARA VER WIREFRAME";
    }
  }

  const toggleXray = () => syncXray(!html.classList.contains("is-xray"));

  inkBtns.forEach((b) => b.addEventListener("click", () => setTinta(b.dataset.tintaId || "bermellon")));
  xrayBtn?.addEventListener("click", toggleXray);
  heroXrayBtn?.addEventListener("click", toggleXray);

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName || "";
    if (e.key.toLowerCase() === "x" && !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
      toggleXray();
    }
  });

  try {
    const saved = localStorage.getItem("opendev-playful-tinta");
    if (saved) setTinta(saved);
  } catch {}
}

/* ==========================================================================
   2. Gooey Blob Líquido + Cursor Swarm Colaborativo (Pausado fuera de pantalla)
   ========================================================================== */
function initGooeyAndSwarm() {
  const stage = document.getElementById("heroPlayground");
  const b1 = document.getElementById("blob1");
  const b2 = document.getElementById("blob2");
  const b3 = document.getElementById("blob3");
  const bp = document.getElementById("blobPointer");
  const swarmEls = Array.from(document.querySelectorAll(".swarm-cursor"));
  if (!stage || !b1 || !b2 || !b3 || !bp) return;

  let visible = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: "120px" });
    io.observe(stage);
  }

  const ptr = { active: false, tx: 520, ty: 240, x: 520, y: 240 };

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    ptr.active = true;
    ptr.tx = e.clientX - r.left;
    ptr.ty = e.clientY - r.top;
  });

  stage.addEventListener("pointerleave", () => {
    ptr.active = false;
  });

  function tick(ts) {
    if (!visible) {
      requestAnimationFrame(tick);
      return;
    }

    const t = ts * 0.001;
    const w = stage.clientWidth || 1000;
    const h = stage.clientHeight || 540;
    const isMobile = w < 600;
    const cx = w * (isMobile ? 0.54 : 0.56);
    const cy = h * (isMobile ? 0.34 : 0.46);
    const spreadX = isMobile ? 0.52 : 1;
    const spreadY = isMobile ? 0.55 : 1;

    if (!ptr.active) {
      ptr.tx = cx + Math.cos(t * 0.9) * (w * (isMobile ? 0.14 : 0.16));
      ptr.ty = cy + Math.sin(t * 1.1) * (h * (isMobile ? 0.08 : 0.14));
    }

    ptr.x += (ptr.tx - ptr.x) * 0.11;
    ptr.y += (ptr.ty - ptr.y) * 0.11;

    const r1 = isMobile ? 54 : 85;
    const r2 = isMobile ? 42 : 65;
    const r3 = isMobile ? 34 : 52;
    const rp = isMobile ? 38 : 59;

    const p1x = cx + Math.cos(t * 0.65) * (95 * spreadX) - r1;
    const p1y = cy + Math.sin(t * 0.8) * (52 * spreadY) - r1;
    const p2x = cx + Math.cos(t * 0.95 + 2.1) * (125 * spreadX) - r2;
    const p2y = cy + Math.sin(t * 0.7 + 1.4) * (66 * spreadY) - r2;
    const p3x = cx + Math.cos(t * 0.55 + 4.2) * (140 * spreadX) - r3;
    const p3y = cy + Math.sin(t * 1.05 + 3.1) * (58 * spreadY) - r3;

    b1.style.transform = `translate3d(${p1x.toFixed(1)}px, ${p1y.toFixed(1)}px, 0)`;
    b2.style.transform = `translate3d(${p2x.toFixed(1)}px, ${p2y.toFixed(1)}px, 0)`;
    b3.style.transform = `translate3d(${p3x.toFixed(1)}px, ${p3y.toFixed(1)}px, 0)`;
    bp.style.transform = `translate3d(${(ptr.x - rp).toFixed(1)}px, ${(ptr.y - rp).toFixed(1)}px, 0)`;

    const anchors = isMobile
      ? [
          [w * 0.1, h * 0.24, 16, 10, 0.7],
          [w * 0.68, h * 0.23, 16, 10, 0.85],
          [w * 0.12, h * 0.44, 14, 8, 0.62],
          [w * 0.68, h * 0.43, 14, 8, 0.78],
        ]
      : [
          [w * 0.18, h * 0.28, 36, 22, 0.7],
          [w * 0.78, h * 0.26, 42, 24, 0.85],
          [w * 0.24, h * 0.68, 38, 18, 0.62],
          [w * 0.74, h * 0.64, 44, 22, 0.78],
        ];

    swarmEls.forEach((el, idx) => {
      const [ax, ay, rx, ry, spd] = anchors[idx % anchors.length];
      const sx = ax + Math.cos(t * spd + idx * 1.7) * rx;
      const sy = ay + Math.sin(t * spd * 1.2 + idx) * ry;
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    });

    if (!reducedMotion) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   3. Ink Fill Reactivo al Scroll
   ========================================================================== */
function initInkFill() {
  const sec = document.getElementById("ink-section");
  if (!sec || reducedMotion) return;

  let scheduled = false;
  const update = () => {
    scheduled = false;
    const r = sec.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const prog = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height * 0.5)));
    sec.style.setProperty("--ink-p", prog.toFixed(3));
  };

  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ==========================================================================
   4. Monitor Creativo por Canales (CH 01 - CH 04)
   ========================================================================== */
const CHANNELS = [
  {
    osd: "CH 01 · KORA CAFÉ",
    title: "Kora Tostadores",
    desc: "Identidad táctil, empaque modular y tienda interactiva con paleta cálida tostada.",
    bg: "linear-gradient(135deg, #FF4D2E 0%, #FF8A3D 100%)",
    svg: `<svg viewBox="0 0 180 120" width="170" height="114" fill="none"><rect x="34" y="22" width="76" height="74" rx="18" fill="rgba(255,255,255,0.2)" stroke="#FFF" stroke-width="3"/><path d="M110 38h18a16 16 0 0 1 0 32h-18" stroke="#FFF" stroke-width="3"/><circle cx="72" cy="59" r="16" fill="#FFF"/></svg>`,
  },
  {
    osd: "CH 02 · NUBE AUDIO",
    title: "Nube Synth Lab",
    desc: "Interfaz web de sintetizador espacial con ondas reactivas y micro-interacciones limpias.",
    bg: "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
    svg: `<svg viewBox="0 0 180 120" width="170" height="114" fill="none"><rect x="26" y="42" width="14" height="36" rx="7" fill="#FFF"/><rect x="52" y="24" width="14" height="72" rx="7" fill="#FFF"/><rect x="78" y="34" width="14" height="52" rx="7" fill="rgba(255,255,255,0.6)"/><rect x="104" y="18" width="14" height="84" rx="7" fill="#FFF"/><rect x="130" y="38" width="14" height="44" rx="7" fill="#FFF"/></svg>`,
  },
  {
    osd: "CH 03 · VELO BICI",
    title: "Velo Urban Mobility",
    desc: "Configurador modular de bicicletas eléctricas urbanas con colorways instantáneos.",
    bg: "linear-gradient(135deg, #059669 0%, #84CC16 100%)",
    svg: `<svg viewBox="0 0 180 120" width="170" height="114" fill="none"><circle cx="48" cy="76" r="24" stroke="#FFF" stroke-width="3.2"/><circle cx="132" cy="76" r="24" stroke="#FFF" stroke-width="3.2"/><path d="M48 76 80 38h36l16 38M80 38l12 38h40" stroke="#FFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    osd: "CH 04 · SOLIS BOTÁNICA",
    title: "Solis Estudio Vivo",
    desc: "Editorial sensorial con ilustraciones geométricas y físicas suaves para cosmética limpia.",
    bg: "linear-gradient(135deg, #DB2777 0%, #8B5CF6 100%)",
    svg: `<svg viewBox="0 0 180 120" width="170" height="114" fill="none"><circle cx="90" cy="60" r="38" fill="rgba(255,255,255,0.16)" stroke="#FFF" stroke-width="2.6"/><ellipse cx="90" cy="60" rx="46" ry="18" transform="rotate(-25 90 60)" stroke="#FFF" stroke-width="2.4"/><circle cx="90" cy="60" r="11" fill="#FFF"/></svg>`,
  },
];

function initMonitor() {
  const btns = Array.from(document.querySelectorAll(".ch-btn"));
  const dial = document.getElementById("tvDialBtn");
  const slide = document.getElementById("tvSlide");
  const tvStatic = document.getElementById("tvStatic");
  const osd = document.getElementById("tvOsd");
  const art = document.getElementById("tvArt");
  const title = document.getElementById("tvProjectTitle");
  const desc = document.getElementById("tvProjectDesc");

  let active = 0;

  function selectChannel(idx, flash = true) {
    active = ((idx % CHANNELS.length) + CHANNELS.length) % CHANNELS.length;
    const ch = CHANNELS[active];
    btns.forEach((b, i) => {
      const act = i === active;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });

    if (dial) dial.style.transform = `rotate(${active * 72}deg)`;

    const apply = () => {
      if (slide) slide.style.setProperty("--ch-bg", ch.bg);
      if (osd) osd.textContent = ch.osd;
      if (art) art.innerHTML = ch.svg;
      if (title) title.textContent = ch.title;
      if (desc) desc.textContent = ch.desc;
    };

    if (flash && tvStatic && !reducedMotion) {
      tvStatic.classList.add("is-flashing");
      setTimeout(() => {
        apply();
        tvStatic.classList.remove("is-flashing");
      }, 130);
    } else {
      apply();
    }
  }

  btns.forEach((b, i) => b.addEventListener("click", () => selectChannel(i, true)));
  dial?.addEventListener("click", () => selectChannel(active + 1, true));
  selectChannel(0, false);
}

/* ==========================================================================
   5. Mazo de Cartas Arrastrables Físicas (Draggable Card Stack)
   ========================================================================== */
const CARDS_DATA = [
  {
    num: "01",
    tag: "FÍSICA SPRING",
    color: "#FF3B2F",
    quote: "“Pasamos de una landing estática aburrida a una experiencia donde la gente se queda jugando y comparte el enlace.”",
    author: "Mateo Valdés",
    role: "Fundador · Kora Café",
  },
  {
    num: "02",
    tag: "MODO RAYOS-X",
    color: "#2563EB",
    quote: "“El detalle de presionar la tecla X para revelar el wireframe generó miles de menciones el primer día del lanzamiento.”",
    author: "Camila Ríos",
    role: "Directora · Nube Audio",
  },
  {
    num: "03",
    tag: "0 DEPENDENCIAS",
    color: "#059669",
    quote: "“Corre a 60fps reales incluso en celulares de gama media y se integró directo en nuestro frontend sin librerías pesadas.”",
    author: "Tomás Herrera",
    role: "Lead Frontend · Velo Bici",
  },
  {
    num: "04",
    tag: "DISEÑO TÁCTIL",
    color: "#DB2777",
    quote: "“Cada micro-interacción tiene nombre propio y propósito; el equipo de producto pudo iterar diez veces más rápido.”",
    author: "Lucía Paredes",
    role: "Producto · Solis Estudio",
  },
];

function initDraggableCards() {
  const stackEl = document.getElementById("cardStack");
  const tossBtn = document.getElementById("tossCardBtn");
  const counter = document.getElementById("cardCounter");
  if (!stackEl) return;

  let order = CARDS_DATA.map((_, idx) => idx);
  const cardEls = CARDS_DATA.map((item) => {
    const el = document.createElement("article");
    el.className = "drag-card";
    el.style.setProperty("--card-accent", item.color);
    el.innerHTML = `
      <div class="drag-card__top">
        <span class="drag-card__tag">${item.tag}</span>
        <span class="mono-pill">ARRASTRA →</span>
      </div>
      <p class="drag-card__quote">${item.quote}</p>
      <div class="drag-card__author">
        <strong>${item.author}</strong>
        <span>${item.role}</span>
      </div>
    `;
    stackEl.appendChild(el);
    return el;
  });

  function layoutStack() {
    const rotations = [0, -3.5, 3, -5.5];
    const offsetsY = [0, 8, 16, 22];
    const scales = [1, 0.96, 0.92, 0.88];

    order.forEach((cardIdx, pos) => {
      const el = cardEls[cardIdx];
      el.style.zIndex = String(order.length - pos);
      el.style.transform = `translate3d(0, ${offsetsY[pos]}px, 0) rotate(${rotations[pos]}deg) scale(${scales[pos]})`;
      el.style.opacity = pos === 0 ? "1" : String(Math.max(0.65, 1 - pos * 0.12));
      el.style.pointerEvents = pos === 0 ? "auto" : "none";
    });

    const frontNum = CARDS_DATA[order[0]]?.num || "01";
    if (counter) counter.textContent = `CARTA ${frontNum} / 04`;
  }

  function tossTop(direction = 1) {
    const topIdx = order[0];
    const el = cardEls[topIdx];
    el.style.transform = `translate3d(${direction * 420}px, -40px, 0) rotate(${direction * 22}deg)`;
    el.style.opacity = "0";
    setTimeout(() => {
      order.push(order.shift());
      layoutStack();
    }, 240);
  }

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let curX = 0;

  cardEls.forEach((el, idx) => {
    el.addEventListener("pointerdown", (e) => {
      if (order[0] !== idx) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      curX = 0;
      el.classList.add("is-dragging");
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging || order[0] !== idx) return;
      curX = e.clientX - startX;
      const dy = (e.clientY - startY) * 0.35;
      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${(curX * 0.055).toFixed(2)}deg)`;
    });

    el.addEventListener("pointerup", () => {
      if (!dragging || order[0] !== idx) return;
      dragging = false;
      el.classList.remove("is-dragging");
      if (Math.abs(curX) > 95) {
        tossTop(curX >= 0 ? 1 : -1);
      } else {
        layoutStack();
      }
    });
  });

  tossBtn?.addEventListener("click", () => tossTop(1));
  layoutStack();
}

/* ==========================================================================
   6. Reveal Seguro + Copiar Comando
   ========================================================================== */
function initExtras() {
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

initPalettesAndXray();
initGooeyAndSwarm();
initInkFill();
initMonitor();
initDraggableCards();
initExtras();
