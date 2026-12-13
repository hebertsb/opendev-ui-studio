// OpenDev UI Studio — Demo Interactiva Estilo #1: Chromatic Motion

const THEMES = {
  "aurora-pearl": "Aurora Pearl",
  "solar-citrus": "Solar Citrus",
  "ocean-prism": "Ocean Prism",
  "mint-studio": "Mint Studio",
  "berry-pop": "Berry Pop",
  "obsidian-neon": "Obsidian Neon",
};

const THEME_KEYS = Object.keys(THEMES);

const SPHERE_ITEMS = [
  {
    id: "orbita-3d",
    code: "01 / 06",
    paletteName: "Cobalto & Cian",
    title: "Órbita Cromática 3D",
    shortSub: "Trigonometría sin/cos con inercia",
    desc: "Proyección trigonométrica con profundidad z, desenfoque trasero progresivo y snap angular por el camino más corto.",
    engine: "60 FPS Nativo",
    accent: "#2563EB",
    accentSoft: "rgba(37, 99, 235, 0.16)",
    gradient: "linear-gradient(135deg, #2563EB 0%, #06B6D4 52%, #7C3AED 100%)",
    art: "rings",
  },
  {
    id: "cuerda-elastica",
    code: "02 / 06",
    paletteName: "Esmeralda & Lima",
    title: "Dock con Cuerda SVG",
    shortSub: "Overshoot elástico y rebote real",
    desc: "Cápsula de navegación con curva cubic-bezier elástica y una cuerda vectorial inferior que vibra en la coordenada del tab.",
    engine: "SVG Path Spring",
    accent: "#059669",
    accentSoft: "rgba(5, 150, 105, 0.16)",
    gradient: "linear-gradient(135deg, #059669 0%, #10B981 55%, #84CC16 100%)",
    art: "wave",
  },
  {
    id: "laminas-vivas",
    code: "03 / 06",
    paletteName: "Coral & Magenta",
    title: "Láminas Expansibles",
    shortSub: "Flex fluido → acordeón táctil",
    desc: "Cinco pilares a todo color que redistribuyen el espacio horizontal en escritorio y colapsan limpio en pantallas de 393px.",
    engine: "Layout Fluid Flex",
    accent: "#F43F5E",
    accentSoft: "rgba(244, 63, 94, 0.16)",
    gradient: "linear-gradient(135deg, #F43F5E 0%, #FB923C 52%, #D946EF 100%)",
    art: "blades",
  },
  {
    id: "campo-magnetico",
    code: "04 / 06",
    paletteName: "Violeta & Fucsia",
    title: "Campo de Flechas",
    shortSub: "Vectores atraídos por el puntero",
    desc: "Matriz de flechas en Canvas 2D que orientan ángulo, longitud y brillo hacia el cursor con órbita Lissajous en reposo.",
    engine: "Canvas 2D DPR≤2",
    accent: "#7C3AED",
    accentSoft: "rgba(124, 58, 237, 0.16)",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #F59E0B 100%)",
    art: "field",
  },
  {
    id: "constelacion-nodos",
    code: "05 / 06",
    paletteName: "Turquesa Neón",
    title: "Constelación Orbital",
    shortSub: "Repulsión orgánica al cursor",
    desc: "Nodos conectados por proximidad con elipses giratorias contrapuestas y repulsión suave cuando el visitante cruza el lienzo.",
    engine: "Mesh Repulsion",
    accent: "#0D9488",
    accentSoft: "rgba(13, 148, 136, 0.16)",
    gradient: "linear-gradient(135deg, #0D9488 0%, #06B6D4 50%, #34D399 100%)",
    art: "nodes",
  },
  {
    id: "sistema-color-mix",
    code: "06 / 06",
    paletteName: "Oro & Ámbar",
    title: "6 Ambientes + Color-Mix",
    shortSub: "Aurora Pearl hasta Obsidian Neon",
    desc: "Paletas vivas armonizadas en vivo mediante color-mix(in srgb, ...) para superficies translúcidas, bordes y botones magnéticos.",
    engine: "CSS Custom Tokens",
    accent: "#D97706",
    accentSoft: "rgba(217, 119, 6, 0.16)",
    gradient: "linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #F43F5E 100%)",
    art: "prism",
  },
];

const CATALOG_ITEMS = [
  {
    id: "sphere",
    category: "motion",
    code: "3D-ORB",
    title: "Carrusel Esférico 3D",
    desc: "Arrastre táctil y de mouse con velocidad, fricción y blur dinámico en las tarjetas posteriores.",
    paletteName: "Cobalto & Cian",
    accent: "#2563EB",
    accentSoft: "rgba(37, 99, 235, 0.16)",
    gradient: "linear-gradient(135deg, #2563EB 0%, #06B6D4 52%, #7C3AED 100%)",
    art: "rings",
  },
  {
    id: "dock",
    category: "motion",
    code: "ELASTIC-SVG",
    title: "Dock + Cuerda Vibrante",
    desc: "Indicador elástico con overshoot y curva Bézier cuadrática pulsada en el eje X del filtro activo.",
    paletteName: "Esmeralda & Lima",
    accent: "#059669",
    accentSoft: "rgba(5, 150, 105, 0.16)",
    gradient: "linear-gradient(135deg, #059669 0%, #10B981 55%, #84CC16 100%)",
    art: "wave",
  },
  {
    id: "magnetic",
    category: "canvas",
    code: "VEC-FIELD",
    title: "Campo Magnético de Flechas",
    desc: "Vectores orientados por atan2 en tiempo real que alternan a órbita Lissajous cuando no hay cursor.",
    paletteName: "Violeta & Fucsia",
    accent: "#7C3AED",
    accentSoft: "rgba(124, 58, 237, 0.16)",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #F59E0B 100%)",
    art: "field",
  },
  {
    id: "constellation",
    category: "canvas",
    code: "NODE-MESH",
    title: "Constelación + Isotipo 3D",
    desc: "Malla de nodos con repulsión y proyección 3D de polígonos interactivos a 60fps sin WebGL pesado.",
    paletteName: "Turquesa Neón",
    accent: "#0D9488",
    accentSoft: "rgba(13, 148, 136, 0.16)",
    gradient: "linear-gradient(135deg, #0D9488 0%, #06B6D4 50%, #34D399 100%)",
    art: "nodes",
  },
  {
    id: "themes",
    category: "color",
    code: "6-THEMES",
    title: "6 Ambientes + Color-Mix",
    desc: "Cinco lienzos luminosos con auroras suaves más Obsidian Neon nocturno con contraste limpio.",
    paletteName: "Coral & Magenta",
    accent: "#F43F5E",
    accentSoft: "rgba(244, 63, 94, 0.16)",
    gradient: "linear-gradient(135deg, #F43F5E 0%, #FB923C 52%, #D946EF 100%)",
    art: "prism",
  },
  {
    id: "sync",
    category: "color",
    code: "LIVE-SYNC",
    title: "Sincronización Cromática",
    desc: "Un solo toque actualiza --active-accent, --active-gradient y --active-soft en toda la interfaz.",
    paletteName: "Uva Eléctrica",
    accent: "#6D28D9",
    accentSoft: "rgba(109, 40, 217, 0.16)",
    gradient: "linear-gradient(135deg, #6D28D9 0%, #A855F7 50%, #38BDF8 100%)",
    art: "blades",
  },
];

const BLADES_DATA = [
  {
    num: "01",
    title: "Cobalto & Cian",
    desc: "Ideal para SaaS, herramientas de desarrollo y hubs de producto que necesitan precisión tecnológica sin caer en el fondo negro plano.",
    tags: ["#2563EB", "#06B6D4", "SaaS & DevTools"],
    accent: "#2563EB",
    accentSoft: "rgba(37, 99, 235, 0.16)",
    gradient: "linear-gradient(135deg, #2563EB 0%, #06B6D4 52%, #7C3AED 100%)",
    art: "rings",
  },
  {
    num: "02",
    title: "Esmeralda & Lima",
    desc: "Energía limpia para fintech, analítica ambiental y productividad de alto contraste con acentos orgánicos.",
    tags: ["#059669", "#84CC16", "Fintech & Data"],
    accent: "#059669",
    accentSoft: "rgba(5, 150, 105, 0.16)",
    gradient: "linear-gradient(135deg, #059669 0%, #10B981 55%, #84CC16 100%)",
    art: "wave",
  },
  {
    num: "03",
    title: "Coral & Magenta",
    desc: "Firma editorial audaz para estudios creativos, lanzamientos de marca y páginas de conversión memorables.",
    tags: ["#F43F5E", "#D946EF", "Brand & Launch"],
    accent: "#F43F5E",
    accentSoft: "rgba(244, 63, 94, 0.16)",
    gradient: "linear-gradient(135deg, #F43F5E 0%, #FB923C 52%, #D946EF 100%)",
    art: "blades",
  },
  {
    num: "04",
    title: "Violeta & Fucsia",
    desc: "Contraste eléctrico para experiencias interactivas, showcases de IA y herramientas multimedia de última generación.",
    tags: ["#7C3AED", "#EC4899", "AI & Interactive"],
    accent: "#7C3AED",
    accentSoft: "rgba(124, 58, 237, 0.16)",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #F59E0B 100%)",
    art: "field",
  },
  {
    num: "05",
    title: "Oro & Ámbar",
    desc: "Calidez solar táctil perfecta para comercio moderno, reservas, educación y plataformas con cercanía humana.",
    tags: ["#D97706", "#F59E0B", "Commerce & Studio"],
    accent: "#D97706",
    accentSoft: "rgba(217, 119, 6, 0.16)",
    gradient: "linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #F43F5E 100%)",
    art: "prism",
  },
];

function renderGeometricSvg(kind, size = 104) {
  const s = size;
  switch (kind) {
    case "rings":
      return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="44" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-dasharray="6 6"/>
        <ellipse cx="60" cy="60" rx="46" ry="20" transform="rotate(-24 60 60)" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse cx="60" cy="60" rx="46" ry="20" transform="rotate(28 60 60)" stroke="rgba(255,255,255,0.72)" stroke-width="2.6"/>
        <circle cx="60" cy="60" r="11" fill="#FFFFFF"/>
        <circle cx="96" cy="44" r="5" fill="#FDE047"/>
      </svg>`;
    case "wave":
      return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" fill="none" aria-hidden="true">
        <rect x="18" y="34" width="84" height="24" rx="12" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" stroke-width="2.4"/>
        <rect x="24" y="39" width="34" height="14" rx="7" fill="#FFFFFF"/>
        <path d="M14 82 Q 60 54 106 82" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M14 92 Q 60 72 106 92" stroke="rgba(255,255,255,0.52)" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case "blades":
      return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" fill="none" aria-hidden="true">
        <rect x="14" y="24" width="18" height="72" rx="9" fill="rgba(255,255,255,0.34)"/>
        <rect x="38" y="18" width="44" height="84" rx="14" fill="rgba(255,255,255,0.25)" stroke="#FFFFFF" stroke-width="2.6"/>
        <rect x="88" y="24" width="18" height="72" rx="9" fill="rgba(255,255,255,0.34)"/>
        <circle cx="60" cy="60" r="12" fill="#FFFFFF"/>
      </svg>`;
    case "field":
      return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" fill="none" aria-hidden="true">
        <g stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 36l16-8m0 0-5 1m5-1-3 5" opacity="0.65"/>
          <path d="M52 34l18-4m0 0-5-2m5 2-4 4"/>
          <path d="M84 36l14 8m0 0-5 1m5-1-2-5" opacity="0.72"/>
          <path d="M24 68l18-6m0 0-5-1m5 1-3 5"/>
          <path d="M52 64l22-12m0 0-6-1m6 1-3 6"/>
          <path d="M82 68l16-8m0 0-5 0m5 0-3 5" opacity="0.75"/>
          <path d="M36 94l18-10m0 0-5 0m5 0-3 5" opacity="0.6"/>
          <path d="M70 92l18-10m0 0-5 0m5 0-3 5"/>
        </g>
      </svg>`;
    case "nodes":
      return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" fill="none" aria-hidden="true">
        <path d="M28 40L62 28L92 50L74 88L34 80Z" stroke="rgba(255,255,255,0.62)" stroke-width="2.2"/>
        <path d="M28 40L74 88M62 28L34 80M62 28L74 88" stroke="rgba(255,255,255,0.45)" stroke-width="1.8"/>
        <circle cx="28" cy="40" r="6" fill="#FFFFFF"/>
        <circle cx="62" cy="28" r="7" fill="#FDE047"/>
        <circle cx="92" cy="50" r="6" fill="#FFFFFF"/>
        <circle cx="74" cy="88" r="7" fill="#6EE7B7"/>
        <circle cx="34" cy="80" r="5" fill="#FFFFFF"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 120 120" width="${s}" height="${s}" fill="none" aria-hidden="true">
        <polygon points="60,16 102,42 102,78 60,104 18,78 18,42" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" stroke-width="2.6"/>
        <polygon points="60,32 86,48 86,72 60,88 34,72 34,48" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="60" cy="60" r="9" fill="#FFFFFF"/>
      </svg>`;
  }
}

/* ==========================================================================
   1. Sincronización Cromática Global + Selector de 6 Ambientes
   ========================================================================== */
function applyActivePalette({ accent, gradient, accentSoft }) {
  const root = document.documentElement;
  root.style.setProperty("--active-accent", accent);
  root.style.setProperty("--active-gradient", gradient);
  root.style.setProperty("--active-soft", accentSoft);
}

function initThemes() {
  const chips = Array.from(document.querySelectorAll(".theme-chip"));
  const badge = document.getElementById("activeThemeBadge");
  const cycleBtn = document.getElementById("cycleThemeBtn");

  const saved = (() => {
    try { return localStorage.getItem("opendev-chromatic-theme"); } catch { return null; }
  })();
  let currentTheme = saved && THEMES[saved] ? saved : "aurora-pearl";

  function setTheme(themeId) {
    if (!THEMES[themeId]) return;
    currentTheme = themeId;
    document.body.dataset.theme = themeId;
    chips.forEach((chip) => {
      const active = chip.dataset.themeId === themeId;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    if (badge) badge.textContent = `Ambiente: ${THEMES[themeId]}`;
    try { localStorage.setItem("opendev-chromatic-theme", themeId); } catch {}
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => setTheme(chip.dataset.themeId));
  });

  if (cycleBtn) {
    cycleBtn.addEventListener("click", () => {
      const nextIdx = (THEME_KEYS.indexOf(currentTheme) + 1) % THEME_KEYS.length;
      setTheme(THEME_KEYS[nextIdx]);
    });
  }

  setTheme(currentTheme);
}

/* ==========================================================================
   2. Carrusel Esférico 3D Arrastrable con Inercia + Spotlight en Vivo
   ========================================================================== */
function initSphereCarousel() {
  const viewport = document.getElementById("sphereViewport");
  const prevBtn = document.getElementById("spherePrev");
  const nextBtn = document.getElementById("sphereNext");
  const spotIndex = document.getElementById("spotIndex");
  const spotPalette = document.getElementById("spotPalette");
  const spotTitle = document.getElementById("spotTitle");
  const spotDesc = document.getElementById("spotDesc");
  const spotEngine = document.getElementById("spotEngine");
  const spotHex = document.getElementById("spotHex");

  if (!viewport) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stepAngle = (Math.PI * 2) / SPHERE_ITEMS.length;

  const cards = SPHERE_ITEMS.map((item, idx) => {
    const el = document.createElement("article");
    el.className = "sphere-card";
    el.style.setProperty("--card-gradient", item.gradient);
    el.dataset.idx = String(idx);
    el.innerHTML = `
      <div class="sphere-card__top">
        <span class="sphere-card__badge">${item.code}</span>
        <span class="sphere-card__badge">${item.paletteName}</span>
      </div>
      <div class="sphere-card__art">${renderGeometricSvg(item.art, 114)}</div>
      <div class="sphere-card__bottom">
        <h3 class="sphere-card__title">${item.title}</h3>
        <p class="sphere-card__sub">${item.shortSub}</p>
      </div>
    `;
    viewport.appendChild(el);
    return el;
  });

  let currentAngle = 0;
  let targetAngle = 0;
  let velocity = 0;
  let isDragging = false;
  let dragStartX = 0;
  let lastDragX = 0;
  let dragDistance = 0;
  let activeIdx = -1;

  function snapAngle(angle, targetIdx) {
    const targetMod = -targetIdx * stepAngle;
    const diff = Math.atan2(Math.sin(targetMod - angle), Math.cos(targetMod - angle));
    return angle + diff;
  }

  function syncSpotlight(idx) {
    if (idx === activeIdx) return;
    activeIdx = idx;
    const item = SPHERE_ITEMS[idx];
    if (!item) return;
    if (spotIndex) spotIndex.textContent = item.code;
    if (spotPalette) spotPalette.textContent = item.paletteName;
    if (spotTitle) spotTitle.textContent = item.title;
    if (spotDesc) spotDesc.textContent = item.desc;
    if (spotEngine) spotEngine.textContent = item.engine;
    if (spotHex) spotHex.textContent = item.accent;
    applyActivePalette(item);
  }

  function updateFrame() {
    const w = viewport.clientWidth || 620;
    const h = viewport.clientHeight || 495;
    const rx = Math.min(w * 0.29, 212);
    const ry = Math.min(h * 0.14, 72);

    let frontIdx = 0;
    let bestZ = -Infinity;

    cards.forEach((card, i) => {
      const theta = i * stepAngle + currentAngle;
      const x = Math.sin(theta) * rx;
      const z = Math.cos(theta);
      const y = Math.sin(theta) * ry * 0.45 - z * 16;
      const scale = 0.66 + (z + 1) * 0.21;
      const opacity = 0.36 + (z + 1) * 0.32;
      const rotateY = Math.sin(theta) * -22;

      card.style.transform =
        `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${(z * 120).toFixed(1)}px) ` +
        `scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(Math.round((z + 2) * 20));
      card.style.filter = z < 0 ? `blur(${((0 - z) * 1.35).toFixed(2)}px)` : "none";
      card.classList.toggle("is-front", z > 0.72);

      if (z > bestZ) {
        bestZ = z;
        frontIdx = i;
      }
    });

    syncSpotlight(frontIdx);
  }

  cards.forEach((card, idx) => {
    card.addEventListener("click", () => {
      if (dragDistance > 10) return;
      velocity = 0;
      targetAngle = snapAngle(currentAngle, idx);
    });
  });

  viewport.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    lastDragX = e.clientX;
    dragDistance = 0;
    velocity = 0;
    viewport.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastDragX;
    lastDragX = e.clientX;
    dragDistance += Math.abs(e.clientX - dragStartX);
    currentAngle += dx * 0.0068;
    targetAngle = currentAngle;
    velocity = dx * 0.0022;
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove("is-dragging");
    const projected = currentAngle + velocity * 14;
    const nearestIdx = (((Math.round(-projected / stepAngle)) % SPHERE_ITEMS.length) + SPHERE_ITEMS.length) % SPHERE_ITEMS.length;
    targetAngle = snapAngle(currentAngle, nearestIdx);
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const next = (activeIdx - 1 + SPHERE_ITEMS.length) % SPHERE_ITEMS.length;
      targetAngle = snapAngle(currentAngle, next);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const next = (activeIdx + 1) % SPHERE_ITEMS.length;
      targetAngle = snapAngle(currentAngle, next);
    });
  }

  function animate() {
    if (!isDragging) {
      const delta = targetAngle - currentAngle;
      currentAngle += delta * (reducedMotion ? 0.35 : 0.11);
      if (!reducedMotion && Math.abs(delta) < 0.0008) {
        // Deriva ambiental ultra sutil en reposo
        targetAngle += 0.00055;
      }
    }
    updateFrame();
    requestAnimationFrame(animate);
  }

  updateFrame();
  requestAnimationFrame(animate);
}

/* ==========================================================================
   3. Dock de Filtros con Cápsula Elástica + Cuerda SVG + Micro-Tilt 3D
   ========================================================================== */
function pluckElasticCord(cordPath, midX) {
  if (!cordPath) return;
  const frames = [17, 2, 14, 6, 11, 8, 9];
  frames.forEach((cy, idx) => {
    setTimeout(() => {
      cordPath.setAttribute("d", `M 10 9 Q ${midX.toFixed(0)} ${cy} 410 9`);
    }, idx * 52);
  });
}

function attachMicroTilt(card) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-py * 5.2).toFixed(2)}deg) rotateY(${(px * 6.2).toFixed(2)}deg) translateY(-4px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
}

function initElasticDockAndCatalog() {
  const dock = document.getElementById("elasticDock");
  const pill = document.getElementById("dockPill");
  const cord = document.getElementById("dockCord");
  const tabs = Array.from(document.querySelectorAll(".dock-tab"));
  const grid = document.getElementById("catalogGrid");

  if (!dock || !pill || !grid) return;

  function renderCards(filter) {
    const filtered = filter === "all" ? CATALOG_ITEMS : CATALOG_ITEMS.filter((item) => item.category === filter);
    grid.innerHTML = "";

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "tilt-card";
      card.style.setProperty("--card-gradient", item.gradient);
      card.style.setProperty("--card-accent", item.accent);
      card.innerHTML = `
        <div class="tilt-card__poster">
          <div class="tilt-card__poster-top">
            <span class="tilt-card__code">${item.code}</span>
            <span class="tilt-card__code">${item.paletteName}</span>
          </div>
          <div class="tilt-card__svg">${renderGeometricSvg(item.art, 74)}</div>
        </div>
        <div>
          <h3 class="tilt-card__title">${item.title}</h3>
          <p class="tilt-card__desc">${item.desc}</p>
        </div>
        <div class="tilt-card__footer">
          <span class="swatch-tag">
            <span class="swatch-tag__dot" aria-hidden="true"></span>
            ${item.accent}
          </span>
          <button type="button" class="apply-chip">Sincronizar</button>
        </div>
      `;
      card.querySelector(".apply-chip")?.addEventListener("click", () => applyActivePalette(item));
      attachMicroTilt(card);
      grid.appendChild(card);
    });
  }

  function movePillToTab(tab, animateCord = true) {
    const offsetX = tab.offsetLeft;
    const width = tab.offsetWidth;
    pill.style.width = `${width}px`;
    pill.style.transform = `translate3d(${offsetX.toFixed(1)}px, 0, 0)`;

    if (animateCord && cord) {
      const ratio = (offsetX + width / 2) / Math.max(dock.clientWidth, 1);
      const midX = Math.max(36, Math.min(384, ratio * 420));
      pluckElasticCord(cord, midX);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      movePillToTab(tab, true);
      renderCards(tab.dataset.filter || "all");
    });
  });

  renderCards("all");
  requestAnimationFrame(() => {
    const activeTab = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
    if (activeTab) movePillToTab(activeTab, false);
  });

  window.addEventListener("resize", () => {
    const activeTab = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
    if (activeTab) movePillToTab(activeTab, false);
  });
}

/* ==========================================================================
   4. Láminas Horizontales Expansibles (Desktop → Acordeón Móvil)
   ========================================================================== */
function initExpandingBlades() {
  const container = document.getElementById("expandingBlades");
  if (!container) return;

  const bladeEls = BLADES_DATA.map((item, idx) => {
    const el = document.createElement("article");
    el.className = `blade${idx === 0 ? " expanded" : ""}`;
    el.setAttribute("role", "listitem");
    el.setAttribute("tabindex", "0");
    el.style.setProperty("--blade-gradient", item.gradient);
    el.innerHTML = `
      <div class="blade__top">
        <span class="blade__num">${item.num}</span>
        <div class="blade__art">${renderGeometricSvg(item.art, 88)}</div>
      </div>
      <div class="blade__content">
        <h3 class="blade__title">${item.title}</h3>
        <div class="blade__details">
          <p class="blade__desc">${item.desc}</p>
          <div class="blade__tags">
            ${item.tags.map((tag) => `<span class="blade__tag">${tag}</span>`).join("")}
          </div>
        </div>
      </div>
    `;

    const activate = () => {
      bladeEls.forEach((b, i) => b.classList.toggle("expanded", i === idx));
      applyActivePalette(item);
    };

    el.addEventListener("click", activate);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });

    container.appendChild(el);
    return el;
  });
}

/* ==========================================================================
   5. Laboratorio Canvas Interactivo (Campo Magnético + Constelación + Isotipo 3D)
   ========================================================================== */
function initCanvasLab() {
  const canvas = document.getElementById("interactiveCanvas");
  const stage = document.getElementById("canvasStage");
  const readout = document.getElementById("canvasPointerReadout");
  const hint = document.getElementById("canvasStageHint");
  const modeDesc = document.getElementById("canvasModeDesc");
  const modeBtns = Array.from(document.querySelectorAll(".mode-btn"));

  if (!canvas || !stage) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const descriptions = {
    arrows: {
      desc: "Grilla de vectores que responden magnéticamente al cursor (y trazan una órbita Lissajous automática en reposo), variando longitud, grosor y luminancia.",
      hint: "Mueve el cursor sobre el campo magnético",
    },
    constellation: {
      desc: "Nodos conectados dinámicamente por proximidad sobre 3 elipses orbitales contrapuestas, con repulsión orgánica al paso del puntero.",
      hint: "Cruza la constelación para repeler los nodos",
    },
    logo3d: {
      desc: "Proyección perspectiva 3D del isotipo geométrico con cara frontal, cara posterior e inercia suave al arrastrar en X e Y.",
      hint: "Arrastra el isotipo 3D para rotarlo con inercia",
    },
  };

  let mode = "arrows";
  let width = 760;
  let height = 410;
  const mouse = { activo: false, x: 380, y: 205 };

  // Estado de constelación
  const nodes = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * 760,
    y: Math.random() * 410,
    vx: (Math.random() - 0.5) * 0.65,
    vy: (Math.random() - 0.5) * 0.65,
    r: 2 + (i % 3),
    acento: i % 3 === 0,
  }));

  // Estado de isotipo 3D
  let rotX = -0.28;
  let rotY = 0.4;
  let velX = 0;
  let velY = 0.011;
  let drag3d = false;
  let last3dX = 0;
  let last3dY = 0;

  const polygonPts = [
    [0, -78], [68, -39], [68, 39], [0, 78], [-68, 39], [-68, -39],
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stage.getBoundingClientRect();
    width = Math.max(280, Math.floor(rect.width));
    height = Math.max(300, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  stage.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.activo = true;
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    if (readout) readout.textContent = `X:${Math.round(mouse.x)} · Y:${Math.round(mouse.y)}`;

    if (drag3d && mode === "logo3d") {
      const dx = e.clientX - last3dX;
      const dy = e.clientY - last3dY;
      last3dX = e.clientX;
      last3dY = e.clientY;
      rotY += dx * 0.012;
      rotX += dy * 0.012;
      velY = dx * 0.003;
      velX = dy * 0.003;
    }
  });

  stage.addEventListener("pointerdown", (e) => {
    if (mode !== "logo3d") return;
    drag3d = true;
    last3dX = e.clientX;
    last3dY = e.clientY;
  });

  window.addEventListener("pointerup", () => {
    drag3d = false;
  });

  stage.addEventListener("pointerleave", () => {
    mouse.activo = false;
    if (readout) readout.textContent = "Auto · Lissajous";
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.canvasMode || "arrows";
      modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      const meta = descriptions[mode];
      if (meta && modeDesc) modeDesc.textContent = meta.desc;
      if (meta && hint) hint.textContent = meta.hint;
    });
  });

  function drawArrows(t) {
    const tx = mouse.activo ? mouse.x : width * 0.5 + Math.cos(t) * (width * 0.27);
    const ty = mouse.activo ? mouse.y : height * 0.5 + Math.sin(t * 1.3) * (height * 0.24);
    const paso = 28;
    const cols = Math.floor((width - 24) / paso);
    const rows = Math.floor((height - 24) / paso);
    const offsetX = (width - (cols - 1) * paso) * 0.5;
    const offsetY = (height - (rows - 1) * paso) * 0.5;

    // Halo del foco magnético
    const glow = ctx.createRadialGradient(tx, ty, 4, tx, ty, 145);
    glow.addColorStop(0, "rgba(56, 189, 248, 0.24)");
    glow.addColorStop(0.55, "rgba(236, 72, 153, 0.09)");
    glow.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = offsetX + c * paso;
        const y = offsetY + r * paso;
        const dx = tx - x;
        const dy = ty - y;
        const dist = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        const intensidad = Math.max(0, 1 - dist / 155);
        const len = 7 + intensidad * 8.5;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        ctx.strokeStyle =
          intensidad > 0.48
            ? `rgba(52, 211, 153, ${0.46 + intensidad * 0.54})`
            : `rgba(56, 189, 248, ${0.22 + intensidad * 0.6})`;
        ctx.lineWidth = 1.15 + intensidad * 1.15;
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.lineTo(len * 0.5, 0);
        ctx.lineTo(len * 0.14, -3.2);
        ctx.moveTo(len * 0.5, 0);
        ctx.lineTo(len * 0.14, 3.2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function drawConstellation(t) {
    // 3 elipses orbitales girando en sentidos opuestos
    ctx.save();
    ctx.translate(width / 2, height / 2);
    [0, 1, 2].forEach((idx) => {
      ctx.save();
      ctx.rotate(t * (idx % 2 === 0 ? 0.22 : -0.18) + idx * 0.9);
      ctx.strokeStyle = idx === 1 ? "rgba(236, 72, 153, 0.18)" : "rgba(56, 189, 248, 0.16)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 110 + idx * 48, 52 + idx * 24, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 12 || a.x > width - 12) a.vx *= -1;
      if (a.y < 12 || a.y > height - 12) a.vy *= -1;

      if (mouse.activo) {
        const dxm = mouse.x - a.x;
        const dym = mouse.y - a.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 150 && distM > 1) {
          a.x -= (dxm / distM) * 0.7;
          a.y -= (dym / distM) * 0.7;
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.34;
          ctx.strokeStyle = a.acento ? `rgba(52, 211, 153, ${alpha})` : `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.acento ? "#34D399" : "#38BDF8";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function project3D(x, y, z) {
    const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
    const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
    const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
    const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
    const fov = 290;
    const escala = fov / (fov + z2 + 120);
    return { x: width / 2 + x1 * escala, y: height / 2 + y2 * escala, z: z2 };
  }

  function drawLogo3D() {
    if (!drag3d) {
      rotY += velY;
      rotX += velX;
      velY = velY * 0.96 + 0.01 * 0.04;
      velX *= 0.94;
    }

    const front = polygonPts.map(([x, y]) => project3D(x, y, 22));
    const back = polygonPts.map(([x, y]) => project3D(x, y, -22));
    const inner = polygonPts.map(([x, y]) => project3D(x * 0.48, y * 0.48, 0));

    // Aristas de profundidad
    ctx.strokeStyle = "rgba(56, 189, 248, 0.48)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < front.length; i++) {
      ctx.beginPath();
      ctx.moveTo(front[i].x, front[i].y);
      ctx.lineTo(back[i].x, back[i].y);
      ctx.stroke();
    }

    const drawPoly = (pts, stroke, fill, lw) => {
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
    };

    drawPoly(back, "rgba(236, 72, 153, 0.55)", "rgba(236, 72, 153, 0.08)", 2);
    drawPoly(inner, "rgba(52, 211, 153, 0.85)", "rgba(52, 211, 153, 0.16)", 2);
    drawPoly(front, "#38BDF8", "rgba(56, 189, 248, 0.14)", 2.5);

    const core = project3D(0, 0, 0);
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.arc(core.x, core.y, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  function loop(ts) {
    const t = ts * 0.001;
    ctx.clearRect(0, 0, width, height);

    if (mode === "arrows") drawArrows(t);
    else if (mode === "constellation") drawConstellation(t);
    else drawLogo3D();

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}

/* ==========================================================================
   6. Botones Magnéticos + Reveal Seguro (Fallback 500ms) + Copiar Comando
   ========================================================================== */
function initMagneticButtons() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

function initReveals() {
  const els = Array.from(document.querySelectorAll(".reveal"));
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
    els.forEach((el) => io.observe(el));
  }
  // Fallback garantizado: nada queda invisible en opacity: 0
  setTimeout(() => els.forEach((el) => el.classList.add("is-visible")), 500);
}

function initCopyInstall() {
  const btn = document.getElementById("copyInstallBtn");
  const code = document.getElementById("installCmd");
  if (!btn || !code) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      btn.textContent = "Copiado";
      setTimeout(() => { btn.textContent = "Copiar"; }, 1800);
    } catch {
      btn.textContent = "Listo";
      setTimeout(() => { btn.textContent = "Copiar"; }, 1400);
    }
  });
}

initThemes();
initSphereCarousel();
initElasticDockAndCatalog();
initExpandingBlades();
initCanvasLab();
initMagneticButtons();
initReveals();
initCopyInstall();
