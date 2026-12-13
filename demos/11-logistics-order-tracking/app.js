// OpenDev UI Studio — Estilo #11: Logistics & Order Tracking (RUTA VIVA · GPS Urbano Real · Datos Sintéticos)

const STEP_META = [
  { name: "Orden Recibida", t: 0.06, eta: 42 },
  { name: "En Hub Central", t: 0.28, eta: 31 },
  { name: "En Ruta Activa", t: 0.54, eta: 22 },
  { name: "Última Milla", t: 0.80, eta: 8 },
  { name: "Entregado", t: 1.0, eta: 0 },
];

// Red vial urbana normalizada (todas las rutas siguen exactamente estas avenidas y esquinas)
const ROAD_X = [
  { x: 0.14, name: "Av. Pacífico", major: true },
  { x: 0.33, name: "C. Roble", major: false },
  { x: 0.50, name: "Av. Libertadores", major: true },
  { x: 0.68, name: "C. Los Álamos", major: false },
  { x: 0.85, name: "Av. Mirador", major: true },
];

const ROAD_Y = [
  { y: 0.22, name: "Blvd. Norte", major: true },
  { y: 0.41, name: "Av. Central", major: true },
  { y: 0.59, name: "Av. Cordillera", major: true },
  { y: 0.74, name: "Vía Costera", major: false },
];

const ROUNDABOUT = { x: 0.50, y: 0.41, r: 17 };

const state = {
  tema: "claro",
  ruta: "cobalto",
  view: "dispatch",
  deliveredToday: 142,
  selectedId: "rv-4091",
  shipments: [
    {
      id: "rv-4091",
      code: "#RV-4091",
      client: "Clínica Andina",
      origin: "Hub Pacífico",
      dest: "Clínica Andina",
      driver: "Camila Ortiz",
      unit: "UNIDAD EV-14 · 88% BAT",
      speed: "44 km/h",
      sensor: "4.2 °C · Frío OK",
      stepIndex: 2,
      displayT: 0.54,
      optimized: false,
      savedMin: 7,
      // Ruta estándar siguiendo calles (con tramo congestionado en Av. Central entre x=0.50 y x=0.68)
      path: [
        [0.14, 0.74],
        [0.14, 0.59],
        [0.33, 0.59],
        [0.33, 0.41],
        [0.50, 0.41],
        [0.68, 0.41],
        [0.68, 0.22],
        [0.85, 0.22],
      ],
      // Ruta rápida evitando congestión por Av. Pacífico + Blvd. Norte
      fastPath: [
        [0.14, 0.74],
        [0.14, 0.41],
        [0.14, 0.22],
        [0.50, 0.22],
        [0.68, 0.22],
        [0.85, 0.22],
      ],
      congestionSegment: [4, 5], // segmento [0.50,0.41] -> [0.68,0.41] en Av. Central
      turns: [
        "Sal desde Hub Pacífico hacia el norte por Av. Pacífico",
        "En 280 m · Gira a la derecha en Av. Cordillera",
        "En 340 m · Sigue por Av. Central hacia C. Los Álamos",
        "En 190 m · Gira a la derecha en Blvd. Norte hacia Clínica Andina",
        "Has llegado a destino · Clínica Andina a la derecha",
      ],
      fastTurns: [
        "Sal desde Hub Pacífico directo al norte por Av. Pacífico",
        "Continúa libre por corredor expreso Av. Pacífico",
        "En 420 m · Gira a la derecha en Blvd. Norte (Vía Rápida)",
        "En 160 m · Llegando por Blvd. Norte a Clínica Andina",
        "Has llegado a destino · 7 min ahorrados con Ruta Rápida",
      ],
      events: [
        { time: "16:10", title: "Orden verificada en Hub Pacífico", desc: "Sello térmico activado a 4.2 °C" },
        { time: "16:28", title: "Unidad EV-14 circulando por C. Roble", desc: "Tráfico moderado detectado en Av. Central" },
        { time: "16:45", title: "Ruta rápida sugerida por Blvd. Norte", desc: "Ahorro estimado de 7 min evitando congestión" },
      ],
    },
    {
      id: "rv-4092",
      code: "#RV-4092",
      client: "Taller Nórdico",
      origin: "Centro Sur",
      dest: "Taller Nórdico",
      driver: "Diego Paredes",
      unit: "UNIDAD EV-09 · 74% BAT",
      speed: "38 km/h",
      sensor: "18.5 kg · Estándar",
      stepIndex: 3,
      displayT: 0.80,
      optimized: true,
      savedMin: 4,
      path: [
        [0.14, 0.59],
        [0.33, 0.59],
        [0.33, 0.74],
        [0.68, 0.74],
        [0.68, 0.59],
        [0.85, 0.59],
      ],
      fastPath: [
        [0.14, 0.59],
        [0.50, 0.59],
        [0.68, 0.59],
        [0.85, 0.59],
      ],
      congestionSegment: null,
      turns: [
        "Preparando salida en Centro Sur",
        "Toma Av. Cordillera hacia el este",
        "Cruza Rotonda Central por Av. Cordillera",
        "En 210 m · Llegada directa a Taller Nórdico",
        "Entrega confirmada en Taller Nórdico",
      ],
      fastTurns: [
        "Preparando salida en Centro Sur",
        "Toma Av. Cordillera directo hacia el este",
        "Vía despejada por Av. Cordillera (0 semáforos críticos)",
        "En 180 m · Llegada directa a Taller Nórdico",
        "Entrega confirmada en Taller Nórdico",
      ],
      events: [
        { time: "15:52", title: "Despacho desde Centro Sur", desc: "Lote de 3 cajas escaneado sin incidencias" },
        { time: "16:36", title: "Última milla por Av. Cordillera", desc: "A 1.1 km del punto de recepción" },
      ],
    },
    {
      id: "rv-4093",
      code: "#RV-4093",
      client: "Café Sierra",
      origin: "Hub Cordillera",
      dest: "Café Sierra",
      driver: "Sofía Luna",
      unit: "UNIDAD EV-21 · 93% BAT",
      speed: "51 km/h",
      sensor: "19.0 °C · Seco OK",
      stepIndex: 1,
      displayT: 0.28,
      optimized: false,
      savedMin: 5,
      path: [
        [0.33, 0.74],
        [0.33, 0.59],
        [0.50, 0.59],
        [0.50, 0.41],
        [0.50, 0.22],
        [0.68, 0.22],
      ],
      fastPath: [
        [0.33, 0.74],
        [0.33, 0.41],
        [0.33, 0.22],
        [0.68, 0.22],
      ],
      congestionSegment: [2, 3],
      turns: [
        "Orden recibida en Hub Cordillera",
        "En 220 m · Gira al norte por C. Roble hacia Av. Libertadores",
        "Cruza Rotonda Central siguiendo al norte",
        "En 150 m · Gira a la derecha en Blvd. Norte hacia Café Sierra",
        "Entrega completada en Café Sierra",
      ],
      fastTurns: [
        "Orden recibida en Hub Cordillera",
        "Sube directo por C. Roble evitando Rotonda Central",
        "En 300 m · Gira a la derecha en Blvd. Norte",
        "En 120 m · Café Sierra a mano izquierda",
        "Entrega completada en Café Sierra (-5 min)",
      ],
      events: [
        { time: "16:18", title: "Clasificado en Hub Cordillera", desc: "Asignado a camioneta eléctrica EV-21" },
        { time: "16:41", title: "Preparando salida por C. Roble", desc: "ETA estimado 31 min" },
      ],
    },
    {
      id: "rv-4094",
      code: "#RV-4094",
      client: "BioLab Sur",
      origin: "Hub Pacífico",
      dest: "BioLab Sur",
      driver: "Mateo Vera",
      unit: "UNIDAD EV-05 · 81% BAT",
      speed: "0 km/h",
      sensor: "3.9 °C · Entregado",
      stepIndex: 4,
      displayT: 1.0,
      optimized: true,
      savedMin: 6,
      path: [
        [0.14, 0.74],
        [0.50, 0.74],
        [0.50, 0.59],
        [0.68, 0.59],
      ],
      fastPath: [
        [0.14, 0.74],
        [0.50, 0.74],
        [0.50, 0.59],
        [0.68, 0.59],
      ],
      congestionSegment: null,
      turns: [
        "Salida desde Hub Pacífico",
        "Toma Vía Costera hacia el este",
        "Gira al norte en Av. Libertadores",
        "Llegando a BioLab Sur",
        "Entrega completada con firma en BioLab Sur",
      ],
      fastTurns: [
        "Salida desde Hub Pacífico",
        "Toma Vía Costera hacia el este",
        "Gira al norte en Av. Libertadores",
        "Llegando a BioLab Sur",
        "Entrega completada con firma en BioLab Sur",
      ],
      events: [
        { time: "15:20", title: "Salida desde Hub Pacífico", desc: "Prioridad médica nivel 1" },
        { time: "15:58", title: "Entrega completada con firma", desc: "Recibido conforme en BioLab Sur" },
      ],
    },
  ],
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastTimer = 0;
let forceMapRedraw = true;

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
}

function activeShipment() {
  return state.shipments.find((s) => s.id === state.selectedId) || state.shipments[0];
}

function getEffectiveEta(sh) {
  const base = STEP_META[sh.stepIndex].eta;
  if (base === 0) return 0;
  return Math.max(3, sh.optimized ? base - sh.savedMin : base);
}

/* ==========================================================================
   1. Geometría de Polilínea GPS (Posición, Ángulo y Tramo Recorrido por Calles)
   ========================================================================== */
function samplePolyline(pts, t) {
  if (pts.length < 2) return { x: pts[0]?.x || 0, y: pts[0]?.y || 0, angle: 0, segIdx: 0 };
  const segLens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLens.push(l);
    total += l;
  }
  const target = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    const l = segLens[i];
    if (acc + l >= target || i === segLens.length - 1) {
      const localT = l > 0 ? Math.max(0, Math.min(1, (target - acc) / l)) : 0;
      const a = pts[i];
      const b = pts[i + 1];
      return {
        x: a.x + (b.x - a.x) * localT,
        y: a.y + (b.y - a.y) * localT,
        angle: Math.atan2(b.y - a.y, b.x - a.x),
        segIdx: i,
      };
    }
    acc += l;
  }
  const last = pts[pts.length - 1];
  return { x: last.x, y: last.y, angle: 0, segIdx: pts.length - 2 };
}

function strokePolyline(ctx, pts, uptoT = 1) {
  if (pts.length < 2) return;
  if (uptoT >= 0.999) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    return;
  }
  const pos = samplePolyline(pts, uptoT);
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i <= pos.segIdx; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

/* ==========================================================================
   2. Render KPIs, HUD GPS, Stepper, Envíos, Unidad EV y Bitácora
   ========================================================================== */
function renderAll() {
  const sh = activeShipment();
  const step = STEP_META[sh.stepIndex];
  const pct = Math.round(step.t * 100);
  const delivered = sh.stepIndex === 4;
  const etaMin = getEffectiveEta(sh);

  const inTransitCount = state.shipments.filter((s) => s.stepIndex < 4).length;
  const activeEtas = state.shipments.filter((s) => s.stepIndex < 4).map((s) => getEffectiveEta(s));
  const avgEta = activeEtas.length ? Math.round(activeEtas.reduce((a, b) => a + b, 0) / activeEtas.length) : 0;

  document.getElementById("kpiInTransit").textContent = String(inTransitCount);
  document.getElementById("kpiEta").textContent = avgEta > 0 ? `${avgEta} min` : "0 min";
  document.getElementById("kpiDelivered").textContent = String(state.deliveredToday);

  document.getElementById("mapHeadline").textContent = `GPS Urbano · Guía ${sh.code}`;
  const liveBadge = document.getElementById("liveRouteBadge");
  liveBadge.classList.toggle("is-delivered", delivered);
  document.getElementById("liveRouteStatus").textContent = delivered
    ? "ENTREGADO · 100%"
    : `${step.name.toUpperCase()} · ${pct}%`;

  // Barra GPS Turn-by-Turn
  const turnList = sh.optimized ? sh.fastTurns : sh.turns;
  document.getElementById("gpsTurnText").textContent = turnList[sh.stepIndex] || turnList[0];
  document.getElementById("gpsTurnSub").textContent = delivered
    ? `Ruta completada · Sello digital ${sh.code}-OK`
    : sh.optimized
      ? `Ruta óptima activa · Ahorrando ${sh.savedMin} min sin congestión`
      : `Tráfico en Av. Central · Pulsa "Ruta rápida (-${sh.savedMin}m)" para desviar por Blvd. Norte`;

  // Botón Ruta Rápida
  const optBtn = document.getElementById("optimizeRouteBtn");
  const optLbl = document.getElementById("optimizeBtnLabel");
  optBtn?.classList.toggle("is-optimized", sh.optimized);
  if (optLbl) optLbl.textContent = sh.optimized ? `Ruta óptima (-${sh.savedMin}m)` : `Ruta rápida (-${sh.savedMin}m)`;

  document.getElementById("hudRouteText").textContent = `${sh.origin} → ${sh.dest}`;
  document.getElementById("hudSpeed").textContent = delivered ? "0 km/h" : sh.optimized ? "54 km/h" : sh.speed;
  document.getElementById("hudSensor").textContent = sh.sensor;
  document.getElementById("hudEta").textContent = delivered ? "Entregado ✓" : `${etaMin} min`;

  // Banner Vista Cliente
  document.getElementById("clientBannerTitle").textContent = delivered
    ? `Pedido ${sh.code} entregado en ${sh.client}`
    : `Tu pedido ${sh.code} llega en ${etaMin} min`;
  document.getElementById("clientBannerSub").textContent = `${sh.unit} · Conducido por ${sh.driver} · ${sh.sensor}`;
  document.getElementById("clientBannerEta").textContent = delivered ? "LISTO" : `${etaMin}m`;

  const advLbl = document.getElementById("advanceBtnLabel");
  if (advLbl) advLbl.textContent = delivered ? "Reiniciar ruta" : sh.stepIndex === 3 ? "Confirmar entrega" : "Avanzar tramo";

  // Stepper 5 pasos
  const stepper = document.getElementById("stepperBar");
  stepper.innerHTML = "";
  STEP_META.forEach((m, idx) => {
    const isDone = idx < sh.stepIndex || delivered;
    const isCur = idx === sh.stepIndex && !delivered;
    const node = document.createElement("div");
    node.className = `step-node${isDone ? " is-done" : ""}${isCur ? " is-current" : ""}`;
    node.innerHTML = `
      <div class="step-node__top">
        <span>0${idx + 1}</span>
        <span class="step-node__state">${isDone ? "OK" : isCur ? "ACTIVO" : "PEND."}</span>
      </div>
      <div class="step-node__name">${m.name}</div>
    `;
    stepper.appendChild(node);
  });

  // Lista de Envíos Activos
  document.getElementById("selectedCodePill").textContent = sh.code;
  const listEl = document.getElementById("shipmentsList");
  listEl.innerHTML = "";
  state.shipments.forEach((item) => {
    const st = STEP_META[item.stepIndex];
    const isDel = item.stepIndex === 4;
    const iEta = getEffectiveEta(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `ship-card${item.id === state.selectedId ? " is-selected" : ""}`;
    btn.dataset.shipId = item.id;
    btn.innerHTML = `
      <div class="ship-card__top">
        <span class="ship-code">${item.code}</span>
        <span class="${isDel ? "pill-ok" : "pill-soft"}">${isDel ? "Entregado" : `${iEta} min`}</span>
      </div>
      <div class="ship-dest">${item.client}</div>
      <div class="ship-meta">
        <span>${st.name}</span>
        <span>${item.driver}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.selectedId = item.id;
      forceMapRedraw = true;
      renderAll();
    });
    listEl.appendChild(btn);
  });

  // Ficha Unidad EV + Comprobante Digital
  document.getElementById("unitBadge").textContent = sh.unit;
  document.getElementById("unitDriver").textContent = sh.driver;
  document.getElementById("unitVerifyPill").textContent = delivered ? "Firmado ✓" : "GPS Activo";
  document.getElementById("podBox").hidden = !delivered;
  document.getElementById("podMeta").textContent = `Recibido en ${sh.client} · Sello ${sh.code}-OK`;

  // Bitácora cronológica
  document.getElementById("timelineCountPill").textContent = `${sh.events.length} eventos registrados`;
  const tl = document.getElementById("timelineList");
  tl.innerHTML = "";
  sh.events.slice(0, 4).forEach((ev, idx) => {
    const card = document.createElement("div");
    card.className = `tl-item${idx === 0 ? " is-latest" : ""}`;
    card.innerHTML = `
      <span class="tl-time">${ev.time}</span>
      <strong>${ev.title}</strong>
      <span>${ev.desc}</span>
    `;
    tl.appendChild(card);
  });

  forceMapRedraw = true;
}

function toggleFastestRoute() {
  const sh = activeShipment();
  sh.optimized = !sh.optimized;
  if (sh.optimized) {
    sh.events.unshift({
      time: nowHHMM(),
      title: `GPS recalculó ruta más rápida (-${sh.savedMin} min)`,
      desc: "Desvío automático por Blvd. Norte evitando tráfico en Av. Central",
    });
    showToast(`Ruta rápida activada (-${sh.savedMin} min) en ${sh.code}`);
  } else {
    showToast(`Ruta estándar restaurada en ${sh.code}`);
  }
  renderAll();
}

function advanceActiveShipment() {
  const sh = activeShipment();
  if (sh.stepIndex < 4) {
    sh.stepIndex += 1;
    const st = STEP_META[sh.stepIndex];
    const eta = getEffectiveEta(sh);
    if (sh.stepIndex === 4) {
      state.deliveredToday += 1;
      sh.events.unshift({
        time: nowHHMM(),
        title: `Entrega confirmada en ${sh.client}`,
        desc: "Firma digital verificada · Comprobante emitido",
      });
      showToast(`Entrega completada: ${sh.code} en ${sh.client}`);
    } else {
      sh.events.unshift({
        time: nowHHMM(),
        title: `GPS avanzó a ${st.name}`,
        desc: `Nuevo ETA estimado: ${eta} min · Navegación en curso`,
      });
      showToast(`${sh.code} avanzó a ${st.name} (ETA ${eta} min)`);
    }
  } else {
    sh.stepIndex = 1;
    sh.displayT = STEP_META[1].t;
    showToast(`Ruta ${sh.code} reiniciada en Hub`);
  }
  renderAll();
}

/* ==========================================================================
   3. Mapa GPS Urbano Real en Canvas (Calles, Rotonda, Tráfico y Flecha GPS)
   ========================================================================== */
function initRouteMapCanvas() {
  const canvas = document.getElementById("routeMapCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 760;
  let height = 430;
  let visible = true;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(280, rect.width);
    height = Math.max(280, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    forceMapRedraw = true;
  }

  resize();
  window.addEventListener("resize", resize);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resize()).observe(canvas.parentElement);
  }

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible) forceMapRedraw = true;
  }, { threshold: 0.05 });
  io.observe(canvas);

  function toPx(normPts) {
    return normPts.map(([nx, ny]) => ({ x: nx * width, y: ny * height }));
  }

  function draw(now) {
    const active = activeShipment();
    const targetT = STEP_META[active.stepIndex].t;
    const diff = targetT - active.displayT;
    if (Math.abs(diff) > 0.002) {
      active.displayT += reducedMotion ? diff : diff * 0.095;
      forceMapRedraw = true;
    } else {
      active.displayT = targetT;
    }

    if (visible || forceMapRedraw) {
      forceMapRedraw = false;
      const style = getComputedStyle(document.documentElement);
      const routeCol = style.getPropertyValue("--route").trim() || "#1d4ed8";
      const routeCol2 = style.getPropertyValue("--route-2").trim() || "#0ea5e9";
      const okCol = style.getPropertyValue("--ok").trim() || "#059669";
      const warnCol = style.getPropertyValue("--warn").trim() || "#d97706";
      const inkCol = style.getPropertyValue("--ink").trim() || "#0f172a";
      const isDark = state.tema === "oscuro";
      const tAnim = reducedMotion ? 0 : now * 0.0022;

      // 1. Base cartográfica (suelo urbano + costa + parques verdes)
      ctx.fillStyle = isDark ? "#0d1627" : "#edf2f7";
      ctx.fillRect(0, 0, width, height);

      // Bahía / río costero
      ctx.fillStyle = isDark ? "rgba(14, 165, 233, 0.12)" : "#dbeafe";
      ctx.beginPath();
      ctx.moveTo(0, height * 0.78);
      ctx.quadraticCurveTo(width * 0.24, height * 0.70, width * 0.36, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Parques urbanos (verde salvia en día, petróleo en noche)
      ctx.fillStyle = isDark ? "rgba(16, 185, 129, 0.11)" : "#dcfce7";
      const parks = [
        [0.18, 0.26, 0.11, 0.11],
        [0.54, 0.62, 0.10, 0.09],
        [0.72, 0.26, 0.09, 0.10],
      ];
      parks.forEach(([px, py, pw, ph]) => {
        ctx.beginPath();
        ctx.roundRect(px * width, py * height, pw * width, ph * height, 10);
        ctx.fill();
      });

      // Manzanas de edificios urbanos entre calles
      ctx.fillStyle = isDark ? "rgba(26, 40, 66, 0.85)" : "#e2e8f0";
      const xs = ROAD_X.map((r) => r.x);
      const ys = ROAD_Y.map((r) => r.y);
      for (let i = 0; i < xs.length - 1; i++) {
        for (let j = 0; j < ys.length - 1; j++) {
          // Omitir donde hay parques
          if ((i === 0 && j === 0) || (i === 2 && j === 2) || (i === 3 && j === 0)) continue;
          const bx = xs[i] * width + 11;
          const by = ys[j] * height + 11;
          const bw = (xs[i + 1] - xs[i]) * width - 22;
          const bh = (ys[j + 1] - ys[j]) * height - 22;
          if (bw > 14 && bh > 14) {
            ctx.beginPath();
            ctx.roundRect(bx, by, bw, bh, 7);
            ctx.fill();
          }
        }
      }

      // 2. Red vial con borde exterior + asfalto interior
      const drawRoadNetwork = (roadColor, widthScale) => {
        ctx.strokeStyle = roadColor;
        ctx.lineCap = "round";
        ROAD_X.forEach((r) => {
          ctx.lineWidth = (r.major ? 10 : 6) * widthScale;
          ctx.beginPath();
          ctx.moveTo(r.x * width, 0);
          ctx.lineTo(r.x * width, height);
          ctx.stroke();
        });
        ROAD_Y.forEach((r) => {
          ctx.lineWidth = (r.major ? 10 : 6) * widthScale;
          ctx.beginPath();
          ctx.moveTo(0, r.y * height);
          ctx.lineTo(width, r.y * height);
          ctx.stroke();
        });
      };

      drawRoadNetwork(isDark ? "rgba(148,163,184,0.22)" : "#cbd5e1", 1.28);
      drawRoadNetwork(isDark ? "#19263e" : "#ffffff", 1.0);

      // Rotonda Central
      const rcx = ROUNDABOUT.x * width;
      const rcy = ROUNDABOUT.y * height;
      ctx.fillStyle = isDark ? "#19263e" : "#ffffff";
      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.28)" : "#cbd5e1";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(rcx, rcy, ROUNDABOUT.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? "rgba(16,185,129,0.22)" : "#bbf7d0";
      ctx.beginPath();
      ctx.arc(rcx, rcy, ROUNDABOUT.r * 0.48, 0, Math.PI * 2);
      ctx.fill();

      // Etiquetas de avenidas principales
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? "rgba(148,163,184,0.72)" : "rgba(71,85,105,0.72)";
      ctx.textAlign = "left";
      ctx.fillText("BLVD. NORTE", width * 0.24, ROAD_Y[0].y * height - 8);
      ctx.fillText("AV. CENTRAL", width * 0.20, ROAD_Y[1].y * height - 8);
      ctx.fillText("AV. CORDILLERA", width * 0.54, ROAD_Y[2].y * height - 8);

      // 3. Otras unidades activas en el mapa (pins discretos)
      state.shipments.forEach((sh) => {
        if (sh.id === state.selectedId) return;
        const pts = toPx(sh.optimized ? sh.fastPath : sh.path);
        const pos = samplePolyline(pts, sh.displayT);
        ctx.fillStyle = isDark ? "rgba(148,163,184,0.55)" : "rgba(100,116,139,0.55)";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4. Ruta Alterna (Ruta Rápida sugerida) o Ruta Estándar fantasma
      const mainPts = toPx(active.optimized ? active.fastPath : active.path);
      const altPts = toPx(active.optimized ? active.path : active.fastPath);

      if (active.stepIndex < 4 && active.path !== active.fastPath) {
        ctx.save();
        ctx.strokeStyle = active.optimized
          ? isDark ? "rgba(148,163,184,0.26)" : "rgba(100,116,139,0.34)"
          : isDark ? "rgba(16,185,129,0.62)" : "rgba(5,150,105,0.55)";
        ctx.lineWidth = 4;
        ctx.lineJoin = "round";
        ctx.setLineDash([7, 7]);
        ctx.lineDashOffset = -tAnim * 12;
        strokePolyline(ctx, altPts, 1);
        ctx.restore();

        // Globo flotante "-7 min · Blvd. Norte" sobre la ruta rápida cuando aún no está activa
        if (!active.optimized) {
          const midAlt = samplePolyline(altPts, 0.48);
          const pillW = 112;
          const pillH = 22;
          ctx.fillStyle = okCol;
          ctx.beginPath();
          ctx.roundRect(midAlt.x - pillW / 2, midAlt.y - 26, pillW, pillH, 99);
          ctx.fill();
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.fillText(`-${active.savedMin} min · Rápida`, midAlt.x, midAlt.y - 11.5);
        }
      }

      // 5. Ruta GPS Activa calle por calle (tramo restante + tramo recorrido + tráfico)
      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // Casing exterior suave de la ruta GPS
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.16)";
      ctx.lineWidth = 9.5;
      strokePolyline(ctx, mainPts, 1);

      // Ruta pendiente completa
      ctx.strokeStyle = active.stepIndex === 4 ? okCol : routeCol2;
      ctx.lineWidth = 5.8;
      strokePolyline(ctx, mainPts, 1);

      // Segmento de tráfico ámbar en la ruta estándar si no se optimizó
      if (!active.optimized && active.congestionSegment && active.stepIndex < 4) {
        const [sA, sB] = active.congestionSegment;
        if (mainPts[sA] && mainPts[sB]) {
          ctx.strokeStyle = warnCol;
          ctx.lineWidth = 6.2;
          ctx.beginPath();
          ctx.moveTo(mainPts[sA].x, mainPts[sA].y);
          ctx.lineTo(mainPts[sB].x, mainPts[sB].y);
          ctx.stroke();
        }
      }

      // Tramo ya recorrido en azul/ruta sólido más intenso
      ctx.strokeStyle = active.stepIndex === 4 ? okCol : routeCol;
      ctx.lineWidth = 6.2;
      strokePolyline(ctx, mainPts, active.displayT);
      ctx.restore();

      // 6. Pins de Origen y Destino con etiquetas claras
      const pStart = mainPts[0];
      const pEnd = mainPts[mainPts.length - 1];

      ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
      ctx.beginPath();
      ctx.arc(pStart.x, pStart.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      const destCol = active.stepIndex === 4 ? okCol : routeCol;
      const pulseR = 11 + Math.sin(tAnim * 2.4) * 3.5;
      ctx.strokeStyle = destCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pEnd.x, pEnd.y, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = destCol;
      ctx.beginPath();
      ctx.arc(pEnd.x, pEnd.y, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Etiquetas de Hub y Destino con fondo pastilla para máxima legibilidad
      const drawTag = (text, x, y) => {
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        const tw = ctx.measureText(text).width + 14;
        ctx.fillStyle = isDark ? "rgba(15,23,42,0.88)" : "rgba(255,255,255,0.94)";
        ctx.beginPath();
        ctx.roundRect(x - tw / 2, y - 24, tw, 18, 6);
        ctx.fill();
        ctx.fillStyle = inkCol;
        ctx.textAlign = "center";
        ctx.fillText(text, x, y - 11.5);
      };
      drawTag(active.origin, pStart.x + 14, pStart.y - 2);
      drawTag(active.dest, pEnd.x - 12, pEnd.y - 4);

      // 7. Flecha GPS Direccional Orientada al Rumbo Real de la Calle
      const liveDrift = active.stepIndex < 4 && !reducedMotion ? Math.sin(tAnim * 1.4) * 0.012 : 0;
      const vSample = samplePolyline(mainPts, Math.min(1, Math.max(0, active.displayT + liveDrift)));

      ctx.save();
      ctx.translate(vSample.x, vSample.y);
      ctx.rotate(vSample.angle);

      // Cono direccional GPS delante del vehículo
      if (active.stepIndex < 4) {
        const coneGrad = ctx.createRadialGradient(0, 0, 4, 18, 0, 34);
        coneGrad.addColorStop(0, "rgba(14, 165, 233, 0.42)");
        coneGrad.addColorStop(1, "transparent");
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 34, -0.45, 0.45);
        ctx.closePath();
        ctx.fill();
      }

      // Disco GPS + flecha blanca de navegación
      ctx.fillStyle = active.stepIndex === 4 ? okCol : routeCol;
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.8;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(6.5, 0);
      ctx.lineTo(-4.5, -4.6);
      ctx.lineTo(-2.2, 0);
      ctx.lineTo(-4.5, 4.6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (!reducedMotion) requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   4. Controles Globales
   ========================================================================== */
function initControls() {
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view || "dispatch";
      document.querySelectorAll(".view-btn").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      const isClient = state.view === "client";
      document.getElementById("clientBanner").hidden = !isClient;
      document.getElementById("dispatchKpis").hidden = isClient;
      forceMapRedraw = true;
    });
  });

  document.querySelectorAll(".route-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.ruta = dot.dataset.rutaId || "cobalto";
      document.documentElement.dataset.ruta = state.ruta;
      document.querySelectorAll(".route-dot").forEach((d) => d.classList.toggle("is-active", d === dot));
      forceMapRedraw = true;
    });
  });

  const themeBtn = document.getElementById("themeToggleBtn");
  const themeLbl = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const sunSvg = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2M20 12h2m-15.66 5.66-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  themeBtn?.addEventListener("click", () => {
    state.tema = state.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = state.tema;
    const dark = state.tema === "oscuro";
    if (themeLbl) themeLbl.textContent = dark ? "Día" : "Radar";
    if (themeIcon) themeIcon.innerHTML = dark ? sunSvg : moonSvg;
    forceMapRedraw = true;
  });

  document.getElementById("optimizeRouteBtn")?.addEventListener("click", toggleFastestRoute);
  document.getElementById("advanceStepBtn")?.addEventListener("click", advanceActiveShipment);

  const copyBtn = document.getElementById("copyBtn");
  const cmdEl = document.getElementById("installCmd");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cmdEl?.textContent.trim() || "");
      copyBtn.textContent = "Copiado";
      setTimeout(() => { copyBtn.textContent = "Copiar"; }, 1600);
    } catch {
      copyBtn.textContent = "Listo";
      setTimeout(() => { copyBtn.textContent = "Copiar"; }, 1200);
    }
  });
}

initControls();
renderAll();
initRouteMapCanvas();
