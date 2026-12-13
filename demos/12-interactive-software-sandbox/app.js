// OpenDev UI Studio — Estilo #12: Interactive Software Sandbox (FORMA FLOW · Datos Sintéticos)

const SCENARIOS = {
  normal: {
    label: "ESCENARIO NORMAL",
    orderId: "ord_90421",
    customer: "valeria.cruz@nexo.demo",
    amount: 148.0,
    currency: "USD",
    tier: "Estándar",
    riskScore: 0.14,
    timings: [11, 38, 19, 16],
  },
  fraud: {
    label: "RIESGO ALTO",
    orderId: "ord_90488",
    customer: "cuenta.nueva@alerta.demo",
    amount: 4920.0,
    currency: "USD",
    tier: "Sin historial",
    riskScore: 0.82,
    timings: [12, 44, 0, 0],
  },
  vip: {
    label: "VIP EXPRESS",
    orderId: "ord_90512",
    customer: "equipo@solaris-vip.demo",
    amount: 890.0,
    currency: "USD",
    tier: "VIP Prioritario",
    riskScore: 0.08,
    timings: [8, 19, 14, 11],
  },
};

const NODES_DEF = [
  {
    id: "n-webhook",
    type: "TRIGGER",
    name: "Webhook Pedido",
    desc: "Valida firma HMAC y esquema JSON de entrada",
    icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg>`,
  },
  {
    id: "n-guard",
    type: "IA GUARD",
    name: "Filtro Antifraude IA",
    desc: "Evalúa riesgo transaccional frente al umbral activo",
    icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>`,
  },
  {
    id: "n-enrich",
    type: "TRANSFORM",
    name: "Enriquecer Cliente",
    desc: "Asigna segmento, prioridad VIP e impuestos",
    icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
  },
  {
    id: "n-invoice",
    type: "ACTION",
    name: "Emitir Factura",
    desc: "Genera comprobante fiscal y notifica por webhook",
    icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  },
];

const state = {
  tema: "claro",
  lab: "violeta",
  scenario: "normal",
  selectedNodeId: "n-guard",
  guardEnabled: true,
  threshold: 0.45,
  outputTab: "json",
  running: false,
  runCount: 1,
  nodeStates: ["ok", "ok", "ok", "ok"],
  lastResult: null,
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastTimer = 0;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2300);
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightJson(obj) {
  const raw = escapeHtml(JSON.stringify(obj, null, 2));
  return raw.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?)/g,
    (m) => {
      if (/^"/.test(m)) {
        if (/:$/.test(m)) return `<span class="j-key">${m}</span>`;
        return `<span class="j-str">${m}</span>`;
      }
      if (/true|false|null/.test(m)) return `<span class="j-bool">${m}</span>`;
      return `<span class="j-num">${m}</span>`;
    }
  );
}

function computeResult() {
  const sc = SCENARIOS[state.scenario] || SCENARIOS.normal;
  const blocked = state.guardEnabled && sc.riskScore > state.threshold;
  const timings = blocked
    ? [sc.timings[0], sc.timings[1], 0, 0]
    : state.guardEnabled
      ? sc.timings
      : [sc.timings[0], 0, sc.timings[2] || 18, sc.timings[3] || 15];
  const totalMs = timings.reduce((a, b) => a + b, 0);
  const executedCount = timings.filter((t) => t > 0).length;

  return {
    blocked,
    httpCode: blocked ? 403 : 200,
    statusLabel: blocked ? "403 BLOQUEADO" : "200 OK",
    totalMs,
    executedCount,
    timings,
    payload: {
      status: blocked ? "blocked_by_ai_guard" : "approved",
      http: blocked ? 403 : 200,
      order_id: sc.orderId,
      customer: sc.customer,
      amount_usd: sc.amount,
      tier: sc.tier,
      ai_guard: {
        enabled: state.guardEnabled,
        risk_score: sc.riskScore,
        threshold: state.threshold,
        decision: blocked ? "HOLD_MANUAL_REVIEW" : "PASS",
      },
      invoice_id: blocked ? null : `inv_${sc.orderId.slice(-5)}`,
      latency_ms: totalMs,
    },
  };
}

/* ==========================================================================
   1. Render Nodos, Cables SVG Dinámicos, KPIs, Inspector y Consola
   ========================================================================== */
function renderNodes() {
  const grid = document.getElementById("nodesGrid");
  if (!grid) return;
  const sc = SCENARIOS[state.scenario];
  const res = state.lastResult || computeResult();
  grid.innerHTML = "";

  NODES_DEF.forEach((n, idx) => {
    const st = state.nodeStates[idx] || "ok";
    const ms = res.timings[idx];
    const pillMap = {
      ok: { cls: "pill-ok", txt: "OK" },
      running: { cls: "pill-soft", txt: "RUN..." },
      blocked: { cls: "pill-crit", txt: "403 STOP" },
      skipped: { cls: "pill-warn", txt: "OMITIDO" },
      idle: { cls: "pill-soft", txt: "LISTO" },
    };
    const p = pillMap[st] || pillMap.idle;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `flow-node${n.id === state.selectedNodeId ? " is-selected" : ""} is-${st}`;
    btn.dataset.nodeId = n.id;
    btn.innerHTML = `
      <div class="node-top">
        <span class="node-icon">${n.icon}</span>
        <span class="${p.cls}">${p.txt}</span>
      </div>
      <div class="node-name">${n.name}</div>
      <div class="node-desc">${n.desc}</div>
      <div class="node-foot">
        <span>${n.type}</span>
        <span>${ms > 0 ? `${ms} ms` : "—"}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.selectedNodeId = n.id;
      renderNodes();
      renderInspector();
    });
    grid.appendChild(btn);
  });

  requestAnimationFrame(drawFlowCables);
}

function drawFlowCables() {
  const board = document.getElementById("flowBoard");
  const svg = document.getElementById("flowSvg");
  if (!board || !svg) return;
  const nodes = Array.from(board.querySelectorAll(".flow-node"));
  if (nodes.length < 2) return;

  const host = board.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${host.width.toFixed(1)} ${host.height.toFixed(1)}`);
  svg.innerHTML = "";

  const isMobileCol = window.innerWidth <= 720;
  const res = state.lastResult || computeResult();

  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i].getBoundingClientRect();
    const b = nodes[i + 1].getBoundingClientRect();
    const sameRow = Math.abs(a.top - b.top) < 30;

    let d = "";
    if (sameRow && !isMobileCol) {
      const x1 = a.right - host.left;
      const y1 = a.top + a.height / 2 - host.top;
      const x2 = b.left - host.left;
      const y2 = b.top + b.height / 2 - host.top;
      const cx = (x1 + x2) / 2;
      d = `M${x1.toFixed(1)},${y1.toFixed(1)} C${cx.toFixed(1)},${y1.toFixed(1)} ${cx.toFixed(1)},${y2.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    } else {
      const x1 = a.left + a.width / 2 - host.left;
      const y1 = a.bottom - host.top;
      const x2 = b.left + b.width / 2 - host.left;
      const y2 = b.top - host.top;
      const cy = (y1 + y2) / 2;
      d = `M${x1.toFixed(1)},${y1.toFixed(1)} C${x1.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    }

    const isBlockedCable = res.blocked && i >= 1;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("id", `cable-${i}`);
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", isBlockedCable ? "var(--line-strong)" : "var(--accent)");
    path.setAttribute("stroke-opacity", isBlockedCable ? "0.45" : "0.7");
    path.setAttribute("stroke-width", "2.8");
    if (isBlockedCable) path.setAttribute("stroke-dasharray", "6 6");
    svg.appendChild(path);

    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("id", `packet-${i}`);
    dot.setAttribute("r", "5.5");
    dot.setAttribute("fill", "var(--accent-2)");
    dot.setAttribute("stroke", "#ffffff");
    dot.setAttribute("stroke-width", "2");
    dot.style.opacity = "0";
    svg.appendChild(dot);
  }
}

function animatePacket(cableIdx, durationMs = 300) {
  if (reducedMotion) return new Promise((r) => setTimeout(r, 140));
  const path = document.getElementById(`cable-${cableIdx}`);
  const dot = document.getElementById(`packet-${cableIdx}`);
  if (!path || !dot) return Promise.resolve();

  return new Promise((resolve) => {
    const len = path.getTotalLength();
    dot.style.opacity = "1";
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / durationMs);
      const pt = path.getPointAtLength(len * p);
      dot.setAttribute("cx", pt.x.toFixed(1));
      dot.setAttribute("cy", pt.y.toFixed(1));
      if (p < 1) requestAnimationFrame(step);
      else {
        dot.style.opacity = "0";
        resolve();
      }
    }
    requestAnimationFrame(step);
  });
}

function renderKPIs() {
  const sc = SCENARIOS[state.scenario];
  const res = state.lastResult || computeResult();

  const statusVal = document.getElementById("kpiStatus");
  statusVal.textContent = res.statusLabel;
  statusVal.className = `kpi-tile__val ${res.blocked ? "is-crit" : "is-accent"}`;

  const statusPill = document.getElementById("httpStatusPill");
  statusPill.textContent = res.blocked ? "DETENIDO IA" : "APROBADO";
  statusPill.className = res.blocked ? "pill-crit" : "pill-ok";

  document.getElementById("kpiLatency").textContent = `${res.totalMs} ms`;
  document.getElementById("runCountPill").textContent = `${state.runCount} ${state.runCount === 1 ? "corrida" : "corridas"}`;
  document.getElementById("kpiNodes").textContent = `${res.executedCount} / 4`;

  const healthPill = document.getElementById("flowHealthPill");
  healthPill.textContent = res.blocked ? "Corte en Guard" : "Flujo completo";
  healthPill.className = res.blocked ? "pill-crit" : "pill-ok";

  document.getElementById("kpiRisk").textContent = sc.riskScore.toFixed(2);
  document.getElementById("thresholdPill").textContent = state.guardEnabled
    ? `Umbral ${state.threshold.toFixed(2)}`
    : "Guard OFF";
  document.getElementById("kpiRiskSub").textContent = res.blocked
    ? "Supera el umbral · Revisión manual"
    : "Dentro del rango seguro";

  const chip = document.getElementById("flowLiveChip");
  const chipTxt = document.getElementById("flowLiveText");
  chip.className = `live-chip ${res.blocked ? "is-crit" : "is-ok"}`;
  chipTxt.textContent = `${res.statusLabel} · ${sc.label}`;
}

function renderInspector() {
  const sc = SCENARIOS[state.scenario];
  const node = NODES_DEF.find((n) => n.id === state.selectedNodeId) || NODES_DEF[1];
  document.getElementById("inspectorTitle").textContent = `Inspector · ${node.name}`;
  document.getElementById("inspectorBadge").textContent = node.type;

  document.getElementById("thresholdValLabel").textContent = state.threshold.toFixed(2);
  document.getElementById("riskMeterFill").style.width = `${Math.round(sc.riskScore * 100)}%`;
  document.getElementById("riskMeterCut").style.left = `${Math.round(state.threshold * 100)}%`;
  document.getElementById("riskScoreTag").innerHTML = `Score escenario actual: <strong>${sc.riskScore.toFixed(2)}</strong>`;

  const willBlock = state.guardEnabled && sc.riskScore > state.threshold;
  const verdict = document.getElementById("riskVerdictTag");
  verdict.textContent = !state.guardEnabled
    ? "Filtro IA desactivado (pasa directo)"
    : willBlock
      ? "Bloqueará con 403 al ejecutar"
      : "Aprobará automáticamente";
  verdict.className = willBlock ? "is-crit" : "is-ok";

  const inputPayload = {
    order_id: sc.orderId,
    customer: sc.customer,
    amount_usd: sc.amount,
    tier: sc.tier,
    risk_signal: sc.riskScore,
  };
  document.getElementById("payloadPreview").textContent = JSON.stringify(inputPayload, null, 2);
}

function renderOutput() {
  const host = document.getElementById("outputView");
  if (!host) return;
  const sc = SCENARIOS[state.scenario];
  const res = state.lastResult || computeResult();

  if (state.outputTab === "json") {
    host.innerHTML = `<pre class="json-pre">${highlightJson(res.payload)}</pre>`;
    return;
  }

  if (state.outputTab === "waterfall") {
    const total = Math.max(1, res.totalMs);
    let offset = 0;
    const rows = NODES_DEF.map((n, idx) => {
      const ms = res.timings[idx];
      const leftPct = (offset / total) * 100;
      const widthPct = ms > 0 ? Math.max(8, (ms / total) * 100) : 0;
      offset += ms;
      const isCrit = res.blocked && idx === 1;
      return `
        <div class="wf-row">
          <div class="wf-top">
            <span>${n.name} (${n.type})</span>
            <span>${ms > 0 ? `${ms} ms` : "omitido"}</span>
          </div>
          <div class="wf-track">
            ${ms > 0 ? `<div class="wf-bar${isCrit ? " is-crit" : ""}" style="left:${leftPct.toFixed(1)}%; width:${Math.min(100 - leftPct, widthPct).toFixed(1)}%"></div>` : ""}
          </div>
        </div>
      `;
    }).join("");
    host.innerHTML = `<div class="wf-list">${rows}</div>`;
    return;
  }

  const curlCmd = [
    `curl -X POST https://api.formaflow.demo/v2/orders \\`,
    `  -H "Authorization: Bearer ff_live_sandbox_demo" \\`,
    `  -H "Content-Type: application/json" \\`,
    `  -d '${JSON.stringify({ order_id: sc.orderId, amount_usd: sc.amount, risk_threshold: state.threshold, ai_guard: state.guardEnabled })}'`,
  ].join("\n");
  host.innerHTML = `<pre class="json-pre">${escapeHtml(curlCmd)}</pre>`;
}

function renderAll() {
  state.lastResult = computeResult();
  const res = state.lastResult;
  if (!state.running) {
    state.nodeStates = res.blocked
      ? ["ok", "blocked", "skipped", "skipped"]
      : state.guardEnabled
        ? ["ok", "ok", "ok", "ok"]
        : ["ok", "skipped", "ok", "ok"];
  }
  renderKPIs();
  renderNodes();
  renderInspector();
  renderOutput();
}

/* ==========================================================================
   2. Motor de Ejecución Animado Paso a Paso con Paquetes SVG
   ========================================================================== */
async function executeFlow() {
  if (state.running) return;
  state.running = true;
  state.runCount += 1;

  const btn = document.getElementById("runFlowBtn");
  const lbl = document.getElementById("runFlowLabel");
  if (btn) btn.disabled = true;
  if (lbl) lbl.textContent = "Ejecutando...";

  const res = computeResult();
  state.lastResult = res;
  state.nodeStates = ["idle", "idle", "idle", "idle"];
  renderNodes();

  // Paso 0: Webhook
  state.nodeStates[0] = "running";
  renderNodes();
  await new Promise((r) => setTimeout(r, 220));
  state.nodeStates[0] = "ok";
  renderNodes();
  await animatePacket(0, 290);

  // Paso 1: Antifraude IA
  if (state.guardEnabled) {
    state.nodeStates[1] = "running";
    renderNodes();
    await new Promise((r) => setTimeout(r, 280));
    if (res.blocked) {
      state.nodeStates[1] = "blocked";
      state.nodeStates[2] = "skipped";
      state.nodeStates[3] = "skipped";
      state.running = false;
      if (btn) btn.disabled = false;
      if (lbl) lbl.textContent = "Ejecutar flujo";
      renderKPIs();
      renderNodes();
      renderOutput();
      showToast(`403 Bloqueado por IA Guard (riesgo ${SCENARIOS[state.scenario].riskScore} > ${state.threshold})`);
      return;
    }
    state.nodeStates[1] = "ok";
  } else {
    state.nodeStates[1] = "skipped";
  }
  renderNodes();
  await animatePacket(1, 290);

  // Paso 2: Enriquecer Cliente
  state.nodeStates[2] = "running";
  renderNodes();
  await new Promise((r) => setTimeout(r, 220));
  state.nodeStates[2] = "ok";
  renderNodes();
  await animatePacket(2, 290);

  // Paso 3: Emitir Factura
  state.nodeStates[3] = "running";
  renderNodes();
  await new Promise((r) => setTimeout(r, 220));
  state.nodeStates[3] = "ok";

  state.running = false;
  if (btn) btn.disabled = false;
  if (lbl) lbl.textContent = "Ejecutar flujo";
  renderKPIs();
  renderNodes();
  renderOutput();
  showToast(`Flujo completado · 200 OK (${res.totalMs} ms)`);
}

/* ==========================================================================
   3. Controles Globales
   ========================================================================== */
function initControls() {
  document.querySelectorAll(".scen-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.scenario = btn.dataset.scen || "normal";
      document.querySelectorAll(".scen-btn").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      renderAll();
    });
  });

  document.querySelectorAll(".lab-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.lab = dot.dataset.labId || "violeta";
      document.documentElement.dataset.lab = state.lab;
      document.querySelectorAll(".lab-dot").forEach((d) => d.classList.toggle("is-active", d === dot));
      requestAnimationFrame(drawFlowCables);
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
    if (themeLbl) themeLbl.textContent = dark ? "Estudio" : "Oscuro";
    if (themeIcon) themeIcon.innerHTML = dark ? sunSvg : moonSvg;
  });

  document.getElementById("runFlowBtn")?.addEventListener("click", executeFlow);

  document.getElementById("guardToggle")?.addEventListener("change", (e) => {
    state.guardEnabled = Boolean(e.target.checked);
    renderAll();
  });

  document.getElementById("thresholdSlider")?.addEventListener("input", (e) => {
    state.threshold = Number(e.target.value);
    renderAll();
  });

  document.querySelectorAll(".out-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.outputTab = btn.dataset.outTab || "json";
      document.querySelectorAll(".out-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderOutput();
    });
  });

  const board = document.getElementById("flowBoard");
  if (board && typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => requestAnimationFrame(drawFlowCables)).observe(board);
  }
  window.addEventListener("resize", () => requestAnimationFrame(drawFlowCables));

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
