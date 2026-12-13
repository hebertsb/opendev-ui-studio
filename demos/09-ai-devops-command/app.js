// OpenDev UI Studio — Estilo #9: AI & DevOps Command (KESTREL OPS · Datos Sintéticos)

const CLUSTERS = {
  "andes-east-1": { nodes: 8, baseGpu: 64.2, baseLat: 42, sla: "99.96%" },
  "pacifico-west-2": { nodes: 6, baseGpu: 51.8, baseLat: 37, sla: "99.99%" },
};

const PIPELINE_STEPS = [
  { id: "lint", num: "01", name: "Lint & AST", ms: "1.2s", state: "done" },
  { id: "eval", num: "02", name: "Eval Agentes", ms: "4.6s", state: "done" },
  { id: "canary", num: "03", name: "Canary 15%", ms: "3.1s", state: "done" },
  { id: "mesh", num: "04", name: "Mesh Sync", ms: "1.8s", state: "done" },
  { id: "prod", num: "05", name: "Producción", ms: "0.9s", state: "done" },
];

const state = {
  tema: "claro",
  acento: "cian",
  cluster: "andes-east-1",
  version: "v4.8.4",
  deploying: false,
  incidentActive: false,
  selectedAgentId: "ag-router",
  logFilter: "ALL",
  latencySeries: [46, 44, 48, 43, 41, 45, 42, 40, 44, 41, 39, 43, 42, 41, 42, 40],
  agents: [
    { id: "ag-router", name: "Kestrel-Router", role: "Enrutador RAG & caché", status: "ok", latency: 31, tokens: 3420, replicas: 4, angle: 0.35, dist: 0.66 },
    { id: "ag-sql", name: "Vega-SQL", role: "Consultas analíticas", status: "ok", latency: 44, tokens: 2680, replicas: 3, angle: 1.42, dist: 0.72 },
    { id: "ag-eval", name: "Orion-Eval", role: "Evaluador de calidad", status: "ok", latency: 49, tokens: 2150, replicas: 3, angle: 2.52, dist: 0.58 },
    { id: "ag-ingest", name: "Pulse-Ingest", role: "Streaming de vectores", status: "ok", latency: 38, tokens: 2940, replicas: 3, angle: 3.58, dist: 0.74 },
    { id: "ag-guard", name: "Aegis-Guard", role: "Políticas y filtrado", status: "ok", latency: 26, tokens: 1890, replicas: 3, angle: 4.62, dist: 0.60 },
    { id: "ag-deploy", name: "Delta-Deploy", role: "Orquestador Canary", status: "ok", latency: 35, tokens: 1740, replicas: 2, angle: 5.56, dist: 0.70 },
  ],
  logs: [
    { ts: "15:04:18", lvl: "DEPLOY", msg: "Release v4.8.4 verificado en andes-east-1 (0 regresiones en Eval Agentes)." },
    { ts: "15:04:29", lvl: "INFO", msg: "Kestrel-Router alcanzó 94.2% de acierto en caché semántica." },
    { ts: "15:04:41", lvl: "INFO", msg: "Aegis-Guard auditó 12,400 peticiones sin bloqueos falsos." },
    { ts: "15:04:55", lvl: "INFO", msg: "Mesh Sync completado entre 8 nodos GPU (balanceo térmico estable)." },
  ],
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastTimer = 0;

function nowTime() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
}

function pushLog(lvl, msg) {
  state.logs.unshift({ ts: nowTime(), lvl, msg });
  if (state.logs.length > 24) state.logs.pop();
  renderLogs();
}

/* ==========================================================================
   1. Render KPIs, Inspector, Pipeline, Sparkline, Flota y Logs
   ========================================================================== */
function renderKPIs() {
  const clusterMeta = CLUSTERS[state.cluster] || CLUSTERS["andes-east-1"];
  const activeAgents = state.agents.filter((a) => a.status !== "paused");
  const totalReplicas = activeAgents.reduce((s, a) => s + a.replicas, 0);
  const totalTokens = activeAgents.reduce((s, a) => s + a.tokens, 0);
  const avgLat = activeAgents.length
    ? Math.round(activeAgents.reduce((s, a) => s + a.latency, 0) / activeAgents.length)
    : 0;
  const p95 = Math.max(22, Math.round((avgLat + clusterMeta.baseLat) * 0.52) + (state.incidentActive ? 34 : 0));
  const gpuLoad = Math.min(96.5, Number((clusterMeta.baseGpu + (totalReplicas - 18) * 1.8 + (state.incidentActive ? 14.5 : 0)).toFixed(1)));

  document.getElementById("kpiAgents").textContent = `${activeAgents.length} / ${state.agents.length}`;
  document.getElementById("kpiReplicasSub").textContent = `${totalReplicas} réplicas en malla activa`;
  document.getElementById("slaPill").textContent = state.incidentActive ? "DEGRADADO" : `${clusterMeta.sla} SLA`;
  document.getElementById("slaPill").className = state.incidentActive ? "pill-crit" : "pill-ok";

  document.getElementById("kpiLatency").textContent = `${p95} ms`;
  const latDelta = document.getElementById("latencyDeltaPill");
  latDelta.textContent = state.incidentActive ? "+34 ms" : "-8 ms";
  latDelta.className = state.incidentActive ? "pill-crit" : "pill-ok";

  document.getElementById("kpiTokens").textContent = totalTokens.toLocaleString("en-US");
  document.getElementById("releasePill").textContent = state.version;

  document.getElementById("kpiGpu").textContent = `${gpuLoad}%`;
  document.getElementById("gpuNodesPill").textContent = `${clusterMeta.nodes} Nodos`;

  const chip = document.getElementById("radarStateChip");
  const chipTxt = document.getElementById("radarStateText");
  chip.classList.toggle("is-alert", state.incidentActive);
  chipTxt.textContent = state.incidentActive ? "ALERTA SRE" : "NOMINAL";

  renderInspector();
}

function renderInspector() {
  const ag = state.agents.find((a) => a.id === state.selectedAgentId) || state.agents[0];
  if (!ag) return;
  document.getElementById("inspName").textContent = ag.name;
  const badge = document.getElementById("inspStatus");
  if (ag.status === "alert") {
    badge.textContent = "INCIDENTE";
    badge.className = "pill-crit";
  } else if (ag.status === "paused") {
    badge.textContent = "PAUSADO";
    badge.className = "pill-warn";
  } else {
    badge.textContent = "ACTIVO";
    badge.className = "pill-ok";
  }
  document.getElementById("inspLatency").textContent = `${ag.latency} ms`;
  document.getElementById("inspTokens").textContent = `${ag.tokens.toLocaleString("en-US")} tok/s`;
  document.getElementById("inspReplicas").textContent = String(ag.replicas);
}

function renderPipeline() {
  const host = document.getElementById("pipelineTrack");
  if (!host) return;
  host.innerHTML = "";

  PIPELINE_STEPS.forEach((st) => {
    const el = document.createElement("div");
    el.className = `pipe-step${st.state === "running" ? " is-running" : ""}${st.state === "done" ? " is-done" : ""}`;
    const label = st.state === "running" ? "RUN" : st.state === "done" ? "OK" : "COLA";
    el.innerHTML = `
      <div class="pipe-step__head">
        <span class="pipe-step__num">${st.num}</span>
        <span class="pipe-step__badge">${label}</span>
      </div>
      <div class="pipe-step__name">${st.name}</div>
      <div class="pipe-step__ms">${st.ms}</div>
    `;
    host.appendChild(el);
  });
}

function renderSparkline() {
  const svg = document.getElementById("latencySpark");
  const rangeEl = document.getElementById("sparkRangeLabel");
  if (!svg) return;

  const data = state.latencySeries;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const padMin = Math.max(15, min - 6);
  const padMax = max + 8;
  const w = 600;
  const h = 132;
  const stepX = w / Math.max(1, data.length - 1);

  const pts = data.map((v, i) => {
    const x = i * stepX;
    const norm = (v - padMin) / Math.max(1, padMax - padMin);
    const y = h - 14 - norm * (h - 28);
    return [x, y];
  });

  const lineD = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L${w},${h} L0,${h} Z`;
  const last = pts[pts.length - 1];
  const strokeVar = state.incidentActive ? "var(--crit)" : "var(--accent)";

  svg.innerHTML = `
    <defs>
      <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${strokeVar}" stop-opacity="0.30" />
        <stop offset="100%" stop-color="${strokeVar}" stop-opacity="0.01" />
      </linearGradient>
    </defs>
    <line x1="0" y1="${(h * 0.32).toFixed(1)}" x2="${w}" y2="${(h * 0.32).toFixed(1)}" stroke="var(--line)" stroke-dasharray="4 4" />
    <line x1="0" y1="${(h * 0.68).toFixed(1)}" x2="${w}" y2="${(h * 0.68).toFixed(1)}" stroke="var(--line)" stroke-dasharray="4 4" />
    <path d="${areaD}" fill="url(#sparkFill)" />
    <path d="${lineD}" fill="none" stroke="${strokeVar}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="4.8" fill="${strokeVar}" />
  `;

  if (rangeEl) rangeEl.textContent = `Min ${min} ms · Max ${max} ms`;
}

function renderAgents() {
  const host = document.getElementById("agentsGrid");
  if (!host) return;
  host.innerHTML = "";

  state.agents.forEach((ag) => {
    const card = document.createElement("article");
    card.className = `agent-card${ag.id === state.selectedAgentId ? " is-selected" : ""}${ag.status === "alert" ? " is-alert" : ""}`;
    card.dataset.agentId = ag.id;

    const pillCls = ag.status === "alert" ? "pill-crit" : ag.status === "paused" ? "pill-warn" : "pill-ok";
    const pillTxt = ag.status === "alert" ? "ALERTA" : ag.status === "paused" ? "PAUSA" : "OK";

    card.innerHTML = `
      <div class="agent-card__top">
        <span class="agent-name">${ag.name}</span>
        <span class="${pillCls}">${pillTxt}</span>
      </div>
      <div class="agent-role">${ag.role}</div>
      <div class="agent-stats">
        <span>${ag.latency} ms</span>
        <span>${ag.tokens.toLocaleString("en-US")} t/s</span>
        <span>×${ag.replicas}</span>
      </div>
      <div class="agent-actions">
        <button type="button" class="agent-btn agent-btn--scale" data-scale-id="${ag.id}">+1 réplica</button>
        <button type="button" class="agent-btn" data-toggle-id="${ag.id}">${ag.status === "paused" ? "Activar" : "Pausar"}</button>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      state.selectedAgentId = ag.id;
      renderAgents();
      renderInspector();
    });

    card.querySelector("[data-scale-id]")?.addEventListener("click", () => {
      ag.replicas += 1;
      ag.tokens += 460;
      ag.latency = Math.max(19, ag.latency - 2);
      state.selectedAgentId = ag.id;
      state.latencySeries.push(Math.max(26, state.latencySeries[state.latencySeries.length - 1] - 2));
      if (state.latencySeries.length > 18) state.latencySeries.shift();
      pushLog("INFO", `${ag.name} escalado a ×${ag.replicas} réplicas (${ag.tokens} tok/s).`);
      renderAll();
      showToast(`${ag.name} escalado a ×${ag.replicas} réplicas`);
    });

    card.querySelector("[data-toggle-id]")?.addEventListener("click", () => {
      ag.status = ag.status === "paused" ? "ok" : "paused";
      state.selectedAgentId = ag.id;
      pushLog(ag.status === "paused" ? "ALERTA" : "INFO", `${ag.name} ${ag.status === "paused" ? "pausado por operador" : "reactivado en la malla"}.`);
      renderAll();
    });

    host.appendChild(card);
  });
}

function renderLogs() {
  const host = document.getElementById("logStream");
  if (!host) return;
  const filtered = state.logFilter === "ALL"
    ? state.logs
    : state.logs.filter((l) => l.lvl === state.logFilter);

  host.innerHTML = "";
  filtered.forEach((l) => {
    const row = document.createElement("div");
    row.className = "log-line";
    row.innerHTML = `
      <span class="log-ts">${l.ts}</span>
      <span class="log-lvl log-lvl--${l.lvl}">${l.lvl}</span>
      <span class="log-msg">${l.msg}</span>
    `;
    host.appendChild(row);
  });
}

function renderAll() {
  renderKPIs();
  renderPipeline();
  renderSparkline();
  renderAgents();
  renderLogs();
}

/* ==========================================================================
   2. Radar Canvas de Flota IA (IntersectionObserver + DPR <= 2)
   ========================================================================== */
function initRadarCanvas() {
  const canvas = document.getElementById("radarCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 480;
  let height = 340;
  let visible = true;
  let drawnOnce = false;
  let nodePositions = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(260, rect.width);
    height = Math.max(260, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawnOnce = false;
  }

  resize();
  window.addEventListener("resize", resize);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resize()).observe(canvas.parentElement);
  }

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
  }, { threshold: 0.05 });
  io.observe(canvas);

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (const np of nodePositions) {
      if (Math.hypot(mx - np.x, my - np.y) <= 22) {
        state.selectedAgentId = np.id;
        renderAgents();
        renderInspector();
        break;
      }
    }
  });

  function draw(now) {
    if (visible || !drawnOnce) {
      drawnOnce = true;
      const style = getComputedStyle(document.documentElement);
      const accent = style.getPropertyValue("--accent").trim() || "#0284c7";
      const okCol = style.getPropertyValue("--ok").trim() || "#059669";
      const warnCol = style.getPropertyValue("--warn").trim() || "#d97706";
      const critCol = style.getPropertyValue("--crit").trim() || "#e11d48";
      const inkCol = style.getPropertyValue("--ink").trim() || "#0f172a";
      const isDark = state.tema === "oscuro";

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.42;
      const maxR = Math.min(width * 0.41, height * 0.37);
      const t = reducedMotion ? 0 : now * 0.0011;

      // Anillos concéntricos + ejes
      ctx.strokeStyle = isDark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.10)";
      ctx.lineWidth = 1;
      for (const ratio of [0.34, 0.66, 0.98]) {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * ratio, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.stroke();

      // Barrido radial suave
      const sweepAng = t % (Math.PI * 2);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAng);
      const grad = ctx.createLinearGradient(0, 0, maxR, 0);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(1, state.incidentActive ? "rgba(225,29,72,0.22)" : isDark ? "rgba(6,182,212,0.24)" : "rgba(2,132,199,0.20)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -0.45, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Nodos de la flota IA + paquetes hacia el núcleo
      nodePositions = [];
      state.agents.forEach((ag, idx) => {
        const ang = ag.angle + Math.sin(t * 0.4 + idx) * 0.05;
        const r = maxR * ag.dist;
        const nx = cx + Math.cos(ang) * r;
        const ny = cy + Math.sin(ang) * r;
        nodePositions.push({ id: ag.id, x: nx, y: ny });

        const nodeColor = ag.status === "alert" ? critCol : ag.status === "paused" ? warnCol : okCol;

        // Enlace hacia el núcleo central
        ctx.strokeStyle = ag.id === state.selectedAgentId
          ? accent
          : isDark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.14)";
        ctx.lineWidth = ag.id === state.selectedAgentId ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        // Paquete animado viajando por el enlace si está activo
        if (ag.status !== "paused" && !reducedMotion) {
          const p = (t * 0.55 + idx * 0.19) % 1;
          const px = cx + (nx - cx) * p;
          const py = cy + (ny - cy) * p;
          ctx.fillStyle = ag.status === "alert" ? critCol : accent;
          ctx.beginPath();
          ctx.arc(px, py, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }

        // Halo de selección o alerta
        if (ag.id === state.selectedAgentId || ag.status === "alert") {
          const pulse = 11 + Math.sin(t * 4.2) * 3;
          ctx.strokeStyle = ag.status === "alert" ? critCol : accent;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(nx, ny, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Punto del nodo
        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(nx, ny, 6.2, 0, Math.PI * 2);
        ctx.fill();

        // Etiqueta compacta
        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = inkCol;
        ctx.textAlign = "center";
        ctx.fillText(ag.name.split("-")[0], nx, ny - 11);
      });

      // Núcleo central del clúster
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? "#0a101b" : "#ffffff";
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    if (!reducedMotion) requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ==========================================================================
   3. Acciones Operativas: Desplegar Pipeline + Simular/Remediar Incidente
   ========================================================================== */
async function runDeployPipeline() {
  if (state.deploying) return;
  state.deploying = true;

  const btn = document.getElementById("deployBtn");
  const btnLbl = document.getElementById("deployBtnLabel");
  const statusPill = document.getElementById("pipelineStatusPill");
  const nextVersion = state.version === "v4.8.4" ? "v4.9.0" : "v4.9.1";

  if (btnLbl) btnLbl.textContent = `Desplegando ${nextVersion}...`;
  if (btn) btn.disabled = true;
  if (statusPill) statusPill.textContent = `En curso · ${nextVersion}`;

  PIPELINE_STEPS.forEach((s) => { s.state = "idle"; });
  renderPipeline();
  pushLog("DEPLOY", `Iniciando rollout ${nextVersion} en clúster ${state.cluster}.`);

  for (const step of PIPELINE_STEPS) {
    step.state = "running";
    renderPipeline();
    await new Promise((r) => setTimeout(r, 340));
    step.state = "done";
    renderPipeline();
  }

  state.version = nextVersion;
  state.agents.forEach((ag) => {
    ag.latency = Math.max(19, ag.latency - 3);
    ag.tokens += 180;
  });
  state.latencySeries.push(Math.max(28, state.latencySeries[state.latencySeries.length - 1] - 4));
  if (state.latencySeries.length > 18) state.latencySeries.shift();

  state.deploying = false;
  if (btn) btn.disabled = false;
  if (btnLbl) btnLbl.textContent = `Desplegar ${nextVersion === "v4.9.0" ? "v4.9.1" : "v4.9.2"}`;
  if (statusPill) statusPill.textContent = `Activo · ${state.version}`;

  pushLog("DEPLOY", `Despliegue ${state.version} completado. Latencia P95 optimizada.`);
  renderAll();
  showToast(`Release ${state.version} en producción`);
}

function toggleIncident() {
  const router = state.agents[0];
  const btn = document.getElementById("incidentBtn");
  const lbl = document.getElementById("incidentBtnLabel");

  if (!state.incidentActive) {
    state.incidentActive = true;
    router.status = "alert";
    router.latency += 54;
    state.selectedAgentId = router.id;
    state.latencySeries.push(78);
    if (state.latencySeries.length > 18) state.latencySeries.shift();
    btn?.classList.add("is-alert");
    if (lbl) lbl.textContent = "Auto-remediar";
    pushLog("ALERTA", `Pico P95 detectado en ${router.name} (+54 ms). Aislamiento preventivo listo.`);
    showToast(`Alerta SRE en ${router.name}`);
  } else {
    state.incidentActive = false;
    router.status = "ok";
    router.latency = Math.max(26, router.latency - 54);
    router.replicas += 1;
    state.latencySeries.push(38);
    if (state.latencySeries.length > 18) state.latencySeries.shift();
    btn?.classList.remove("is-alert");
    if (lbl) lbl.textContent = "Simular incidente";
    pushLog("DEPLOY", `Auto-remediación completada en ${router.name} (×${router.replicas} réplicas, P95 estable).`);
    showToast(`${router.name} restaurado automáticamente`);
  }

  renderAll();
}

/* ==========================================================================
   4. Controles Globales: Clúster, Acentos, Día/Noche, Filtros y Paleta (K)
   ========================================================================== */
function initControls() {
  const clusterBtns = Array.from(document.querySelectorAll(".cluster-btn"));
  clusterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cluster = btn.dataset.cluster || "andes-east-1";
      clusterBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      pushLog("INFO", `Contexto cambiado al clúster ${state.cluster}.`);
      renderKPIs();
    });
  });

  const accentDots = Array.from(document.querySelectorAll(".accent-dot"));
  accentDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      state.acento = dot.dataset.acentoId || "cian";
      document.documentElement.dataset.acento = state.acento;
      accentDots.forEach((d) => d.classList.toggle("is-active", d === dot));
    });
  });

  const themeBtn = document.getElementById("themeToggleBtn");
  const themeLbl = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const sunSvg = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2M20 12h2m-15.66 5.66-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  const toggleTheme = () => {
    state.tema = state.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = state.tema;
    const dark = state.tema === "oscuro";
    if (themeLbl) themeLbl.textContent = dark ? "Día" : "Comando";
    if (themeIcon) themeIcon.innerHTML = dark ? sunSvg : moonSvg;
  };
  themeBtn?.addEventListener("click", toggleTheme);

  document.getElementById("deployBtn")?.addEventListener("click", runDeployPipeline);
  document.getElementById("incidentBtn")?.addEventListener("click", toggleIncident);

  const filterBtns = Array.from(document.querySelectorAll(".filter-chip"));
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.logFilter = btn.dataset.logFilter || "ALL";
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderLogs();
    });
  });

  // Modal Paleta de Comandos
  const modal = document.getElementById("cmdModal");
  const openModal = () => { if (modal) modal.hidden = false; };
  const closeModal = () => { if (modal) modal.hidden = true; };

  document.getElementById("cmdPaletteBtn")?.addEventListener("click", openModal);
  document.getElementById("closeCmdModal")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  window.addEventListener("keydown", (e) => {
    if ((e.key === "k" || e.key === "K") && !e.target.closest("input, textarea")) {
      e.preventDefault();
      if (modal) modal.hidden = !modal.hidden;
    } else if (e.key === "Escape") {
      closeModal();
    }
  });

  document.querySelectorAll(".cmd-item").forEach((item) => {
    item.addEventListener("click", () => {
      const cmd = item.dataset.cmd;
      closeModal();
      if (cmd === "deploy") runDeployPipeline();
      else if (cmd === "incident") toggleIncident();
      else if (cmd === "toggle-theme") toggleTheme();
      else if (cmd === "scale-all") {
        state.agents.forEach((a) => { a.replicas += 1; a.tokens += 320; });
        pushLog("INFO", "Auto-escalado global ejecutado (+1 réplica en toda la flota).");
        renderAll();
        showToast("Flota escalada (+1 réplica por agente)");
      }
    });
  });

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
initRadarCanvas();
