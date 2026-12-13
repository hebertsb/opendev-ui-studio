// OpenDev UI Studio — Estilo #11: Logistics & Order Tracking (RUTA VIVA · Datos Sintéticos)

const STEP_META = [
  { name: "Orden Recibida", t: 0.08, eta: 42 },
  { name: "En Hub Central", t: 0.30, eta: 31 },
  { name: "En Ruta Activa", t: 0.56, eta: 22 },
  { name: "Última Milla", t: 0.82, eta: 8 },
  { name: "Entregado", t: 1.0, eta: 0 },
];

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
      displayT: 0.56,
      p0: [0.16, 0.58],
      p1: [0.46, 0.14],
      p2: [0.82, 0.30],
      events: [
        { time: "16:10", title: "Orden verificada en Hub Pacífico", desc: "Sello térmico activado a 4.2 °C" },
        { time: "16:28", title: "Unidad EV-14 en corredor norte", desc: "Velocidad promedio 44 km/h · Tráfico fluido" },
        { time: "16:45", title: "Aproximación a zona hospitalaria", desc: "Ventana garantizada antes de 17:15" },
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
      displayT: 0.82,
      p0: [0.18, 0.28],
      p1: [0.54, 0.58],
      p2: [0.80, 0.68],
      events: [
        { time: "15:52", title: "Despacho desde Centro Sur", desc: "Lote de 3 cajas escaneado sin incidencias" },
        { time: "16:36", title: "Última milla iniciada", desc: "A 1.4 km del punto de recepción" },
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
      displayT: 0.30,
      p0: [0.22, 0.64],
      p1: [0.44, 0.42],
      p2: [0.74, 0.24],
      events: [
        { time: "16:18", title: "Clasificado en Hub Cordillera", desc: "Asignado a camioneta eléctrica EV-21" },
        { time: "16:41", title: "Preparando salida a corredor este", desc: "ETA estimado 31 min" },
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
      p0: [0.14, 0.70],
      p1: [0.42, 0.74],
      p2: [0.68, 0.58],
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
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2300);
}

function activeShipment() {
  return state.shipments.find((s) => s.id === state.selectedId) || state.shipments[0];
}

/* ==========================================================================
   1. Render KPIs, Stepper, Lista de Envíos, Unidad EV y Bitácora
   ========================================================================== */
function renderAll() {
  const sh = activeShipment();
  const step = STEP_META[sh.stepIndex];
  const pct = Math.round(step.t * 100);
  const delivered = sh.stepIndex === 4;

  // KPIs
  const inTransitCount = state.shipments.filter((s) => s.stepIndex < 4).length;
  const activeEtas = state.shipments.filter((s) => s.stepIndex < 4).map((s) => STEP_META[s.stepIndex].eta);
  const avgEta = activeEtas.length ? Math.round(activeEtas.reduce((a, b) => a + b, 0) / activeEtas.length) : 0;

  document.getElementById("kpiInTransit").textContent = String(inTransitCount);
  document.getElementById("kpiEta").textContent = avgEta > 0 ? `${avgEta} min` : "0 min";
  document.getElementById("kpiDelivered").textContent = String(state.deliveredToday);

  // Encabezado del mapa y HUD
  document.getElementById("mapHeadline").textContent = `Corredor Urbano · Guía ${sh.code}`;
  const liveBadge = document.getElementById("liveRouteBadge");
  liveBadge.classList.toggle("is-delivered", delivered);
  document.getElementById("liveRouteStatus").textContent = delivered ? "ENTREGADO · 100%" : `${step.name.toUpperCase()} · ${pct}%`;

  document.getElementById("hudRouteText").textContent = `${sh.origin} → ${sh.dest}`;
  document.getElementById("hudSpeed").textContent = delivered ? "0 km/h" : sh.speed;
  document.getElementById("hudSensor").textContent = sh.sensor;
  document.getElementById("hudEta").textContent = delivered ? "Entregado ✓" : `${step.eta} min`;

  // Banner Vista Cliente
  document.getElementById("clientBannerTitle").textContent = delivered
    ? `Pedido ${sh.code} entregado en ${sh.client}`
    : `Tu pedido ${sh.code} llega en ${step.eta} min`;
  document.getElementById("clientBannerSub").textContent = `${sh.unit} · Conducido por ${sh.driver} · ${sh.sensor}`;
  document.getElementById("clientBannerEta").textContent = delivered ? "LISTO" : `${step.eta}m`;

  // Botón Avanzar tramo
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
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `ship-card${item.id === state.selectedId ? " is-selected" : ""}`;
    btn.dataset.shipId = item.id;
    btn.innerHTML = `
      <div class="ship-card__top">
        <span class="ship-code">${item.code}</span>
        <span class="${isDel ? "pill-ok" : "pill-soft"}">${isDel ? "Entregado" : `${st.eta} min`}</span>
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
  const verifyPill = document.getElementById("unitVerifyPill");
  verifyPill.textContent = delivered ? "Firmado ✓" : "GPS Activo";
  const podBox = document.getElementById("podBox");
  podBox.hidden = !delivered;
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

function advanceActiveShipment() {
  const sh = activeShipment();
  if (sh.stepIndex < 4) {
    sh.stepIndex += 1;
    const st = STEP_META[sh.stepIndex];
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
        title: `Tramo actualizado: ${st.name}`,
        desc: `Nuevo ETA estimado: ${st.eta} min · Unidad en curso`,
      });
      showToast(`${sh.code} avanzó a ${st.name} (ETA ${st.eta} min)`);
    }
  } else {
    sh.stepIndex = 1;
    sh.displayT = STEP_META[1].t;
    showToast(`Ruta ${sh.code} reiniciada en Hub`);
  }
  renderAll();
}

/* ==========================================================================
   2. Mapa Cartográfico Canvas con Curvas Bézier y Vehículo Interpolado
   ========================================================================== */
function quadPt(p0, p1, p2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function initRouteMapCanvas() {
  const canvas = document.getElementById("routeMapCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 760;
  let height = 410;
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

  function draw(now) {
    const active = activeShipment();
    const targetT = STEP_META[active.stepIndex].t;
    const diff = targetT - active.displayT;
    if (Math.abs(diff) > 0.002) {
      active.displayT += reducedMotion ? diff : diff * 0.1;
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
      const inkCol = style.getPropertyValue("--ink").trim() || "#0f172a";
      const isDark = state.tema === "oscuro";
      const tAnim = reducedMotion ? 0 : now * 0.002;

      // Fondo cartográfico
      ctx.fillStyle = isDark ? "#0e1729" : "#edf3f8";
      ctx.fillRect(0, 0, width, height);

      // Bahía costera suave en esquina inferior izquierda
      ctx.fillStyle = isDark ? "rgba(14, 165, 233, 0.08)" : "rgba(14, 165, 233, 0.10)";
      ctx.beginPath();
      ctx.moveTo(0, height * 0.72);
      ctx.quadraticCurveTo(width * 0.18, height * 0.62, width * 0.28, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Manzanas urbanas arquitectónicas
      ctx.fillStyle = isDark ? "rgba(30, 46, 74, 0.72)" : "rgba(226, 234, 243, 0.85)";
      const blocks = [
        [0.08, 0.12, 0.12, 0.12], [0.24, 0.10, 0.14, 0.11], [0.44, 0.12, 0.15, 0.10], [0.65, 0.09, 0.16, 0.12],
        [0.10, 0.32, 0.11, 0.14], [0.28, 0.29, 0.13, 0.14], [0.48, 0.30, 0.14, 0.13], [0.68, 0.30, 0.15, 0.14],
        [0.34, 0.50, 0.14, 0.14], [0.54, 0.52, 0.14, 0.13], [0.74, 0.50, 0.14, 0.14],
      ];
      blocks.forEach(([bx, by, bw, bh]) => {
        ctx.beginPath();
        ctx.roundRect(bx * width, by * height, bw * width, bh * height, 8);
        ctx.fill();
      });

      // Red vial principal
      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.14)" : "#ffffff";
      ctx.lineWidth = 3;
      for (const ry of [0.25, 0.47, 0.68]) {
        ctx.beginPath();
        ctx.moveTo(0, ry * height);
        ctx.lineTo(width, ry * height);
        ctx.stroke();
      }
      for (const rx of [0.22, 0.44, 0.64, 0.84]) {
        ctx.beginPath();
        ctx.moveTo(rx * width, 0);
        ctx.lineTo(rx * width, height);
        ctx.stroke();
      }

      // Dibujar todas las rutas (inactivas tenues, activa protagonista)
      state.shipments.forEach((sh) => {
        const isActive = sh.id === state.selectedId;
        const p0 = { x: sh.p0[0] * width, y: sh.p0[1] * height };
        const p1 = { x: sh.p1[0] * width, y: sh.p1[1] * height };
        const p2 = { x: sh.p2[0] * width, y: sh.p2[1] * height };

        // Curva proyectada punteada
        ctx.save();
        ctx.setLineDash(isActive ? [7, 7] : [4, 6]);
        ctx.lineDashOffset = isActive ? -tAnim * 14 : 0;
        ctx.strokeStyle = isActive
          ? isDark ? "rgba(148,163,184,0.42)" : "rgba(15,23,42,0.24)"
          : isDark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.10)";
        ctx.lineWidth = isActive ? 3 : 1.6;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
        ctx.stroke();
        ctx.restore();

        if (!isActive) {
          const pos = quadPt(p0, p1, p2, sh.displayT);
          ctx.fillStyle = isDark ? "rgba(148,163,184,0.5)" : "rgba(100,116,139,0.55)";
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        // Tramo recorrido sólido luminoso para la ruta activa
        const steps = 42;
        const maxSteps = Math.max(2, Math.round(steps * sh.displayT));
        const grad = ctx.createLinearGradient(p0.x, p0.y, p2.x, p2.y);
        grad.addColorStop(0, routeCol);
        grad.addColorStop(1, sh.stepIndex === 4 ? okCol : routeCol2);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let i = 0; i <= maxSteps; i++) {
          const tt = (i / steps);
          const pt = quadPt(p0, p1, p2, tt);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        // Pin Origen y Destino
        ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
        ctx.beginPath();
        ctx.arc(p0.x, p0.y, 6, 0, Math.PI * 2);
        ctx.fill();

        const destColor = sh.stepIndex === 4 ? okCol : routeCol;
        const ringR = 11 + Math.sin(tAnim * 2.4) * 3.5;
        ctx.strokeStyle = destColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = destColor;
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 7, 0, Math.PI * 2);
        ctx.fill();

        // Etiquetas de Origen y Destino
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillStyle = inkCol;
        ctx.textAlign = "center";
        ctx.fillText(sh.origin, p0.x, p0.y - 12);
        ctx.fillText(sh.dest, p2.x, p2.y - 16);

        // Vehículo EV animado sobre la curva
        const vPos = quadPt(p0, p1, p2, sh.displayT);
        ctx.fillStyle = sh.stepIndex === 4 ? okCol : routeCol;
        ctx.beginPath();
        ctx.arc(vPos.x, vPos.y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(vPos.x, vPos.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    if (!reducedMotion) requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. Controles: Vista Despacho/Cliente, 3 Paletas, Modo Noche Radar y Avanzar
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
