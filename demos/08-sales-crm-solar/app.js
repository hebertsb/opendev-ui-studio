// OpenDev UI Studio — Estilo #8: Sales CRM Solar (SOLARIS CRM · Datos Sintéticos)

const STAGES = [
  { id: "qualified", name: "Calificados", prob: 25, color: "#64748B", next: "proposal", action: "A propuesta →" },
  { id: "proposal", name: "Propuesta", prob: 55, color: "#F59E0B", next: "negotiation", action: "Negociar →" },
  { id: "negotiation", name: "Negociación", prob: 85, color: "#EA580C", next: "won", action: "Cerrar trato ✓" },
  { id: "won", name: "Cerrado Ganado", prob: 100, color: "#059669", next: null, action: null },
];

const PERIODS = {
  mes: { label: "OBJETIVO MENSUAL", quota: 65000, mult: 0.45 },
  q4: { label: "OBJETIVO Q4 2026", quota: 150000, mult: 1.0 },
  anual: { label: "OBJETIVO ANUAL", quota: 540000, mult: 3.6 },
};

const state = {
  tema: "claro",
  solar: "mandarina",
  period: "q4",
  deals: [
    { id: "d1", company: "Kora Retail", value: 18500, stage: "qualified", owner: "Elena Ríos", isNew: false },
    { id: "d2", company: "Brava Tech", value: 14000, stage: "qualified", owner: "Paula Vega", isNew: false },
    { id: "d3", company: "NubeLogix", value: 24500, stage: "proposal", owner: "Martín Soto", isNew: false },
    { id: "d4", company: "Andes Bio", value: 19000, stage: "proposal", owner: "Elena Ríos", isNew: false },
    { id: "d5", company: "Velo Energy", value: 28000, stage: "negotiation", owner: "Elena Ríos", isNew: false },
    { id: "d6", company: "Solis Media", value: 20000, stage: "negotiation", owner: "Martín Soto", isNew: false },
    { id: "d7", company: "Pacífico Cloud", value: 34500, stage: "won", owner: "Elena Ríos", isNew: false },
    { id: "d8", company: "Grupo Altamar", value: 31000, stage: "won", owner: "Martín Soto", isNew: false },
    { id: "d9", company: "Lumina Studio", value: 24000, stage: "won", owner: "Paula Vega", isNew: false },
  ],
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmtUSD = (n) => `$${Math.round(n).toLocaleString("en-US")}`;

let toastTimer = 0;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2500);
}

/* ==========================================================================
   1. Micro-Celebración de Partículas Canvas (0% CPU en Reposo)
   ========================================================================== */
const particles = [];
let burstRunning = false;

function spawnWinBurst(x, y) {
  if (reducedMotion) return;
  const canvas = document.getElementById("burstCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#EA580C", "#F59E0B", "#10B981", "#FB7185", "#FACC15"];
  for (let i = 0; i < 34; i++) {
    const ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.35;
    const spd = 2.6 + Math.random() * 5.4;
    particles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 2.4,
      size: 4 + Math.random() * 4.5,
      color: colors[i % colors.length],
      life: 1,
    });
  }

  if (burstRunning) return;
  burstRunning = true;

  function step() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.life -= 0.022;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (particles.length > 0) {
      requestAnimationFrame(step);
    } else {
      burstRunning = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
  requestAnimationFrame(step);
}

/* ==========================================================================
   2. Render KPIs + Anillo de Meta + Embudo + Líderes + Kanban
   ========================================================================== */
function renderAll() {
  const periodMeta = PERIODS[state.period] || PERIODS.q4;
  const mult = periodMeta.mult;

  const wonDeals = state.deals.filter((d) => d.stage === "won");
  const openDeals = state.deals.filter((d) => d.stage !== "won");

  const wonSum = wonDeals.reduce((acc, d) => acc + d.value, 0) * mult;
  const openSum = openDeals.reduce((acc, d) => acc + d.value, 0) * mult;
  const totalCount = Math.max(1, state.deals.length);
  const winRate = ((wonDeals.length / totalCount) * 100).toFixed(1);
  const avgTicket = wonDeals.length > 0 ? wonSum / wonDeals.length : 0;

  document.getElementById("kpiWon").textContent = fmtUSD(wonSum);
  document.getElementById("kpiWonSub").textContent = `${wonDeals.length} tratos cerrados en el período`;
  document.getElementById("kpiPipeline").textContent = fmtUSD(openSum);
  document.getElementById("activeCountPill").textContent = `${openDeals.length} abiertos`;
  document.getElementById("kpiWinRate").textContent = `${winRate}%`;
  document.getElementById("kpiAvgTicket").textContent = fmtUSD(avgTicket);

  // Anillo de Meta SVG
  const pctRaw = Math.min(1.25, wonSum / periodMeta.quota);
  const pctInt = Math.round(pctRaw * 100);
  const circumference = 289;
  const offset = circumference * (1 - Math.min(1, pctRaw));
  const circle = document.getElementById("quotaProgressCircle");
  if (circle) circle.style.strokeDashoffset = offset.toFixed(1);
  document.getElementById("quotaPctText").textContent = `${pctInt}%`;
  document.getElementById("quotaPeriodLabel").textContent = periodMeta.label;
  document.getElementById("quotaTargetTitle").textContent = `${fmtUSD(periodMeta.quota)} USD`;
  const rem = Math.max(0, periodMeta.quota - wonSum);
  document.getElementById("quotaRemainingText").textContent =
    rem === 0
      ? "Meta superada en el período actual."
      : `Faltan ${fmtUSD(rem)} para alcanzar el 100% del objetivo.`;

  renderKanban(mult);
  renderFunnel(mult);
  renderReps(mult);
}

function renderKanban(mult) {
  const board = document.getElementById("kanbanBoard");
  if (!board) return;
  board.innerHTML = "";

  STAGES.forEach((stage) => {
    const colDeals = state.deals.filter((d) => d.stage === stage.id);
    const colSum = colDeals.reduce((acc, d) => acc + d.value, 0) * mult;

    const col = document.createElement("div");
    col.className = "kanban-col";
    col.dataset.stageId = stage.id;
    col.innerHTML = `
      <div class="kanban-col__head">
        <span class="col-title-wrap">
          <span class="col-dot" style="background:${stage.color}"></span>
          <span class="col-name">${stage.name}</span>
        </span>
        <span class="col-total">${fmtUSD(colSum)}</span>
      </div>
    `;

    // Soporte Drag & Drop entre columnas
    col.addEventListener("dragover", (e) => {
      e.preventDefault();
      col.classList.add("is-drag-over");
    });
    col.addEventListener("dragleave", () => col.classList.remove("is-drag-over"));
    col.addEventListener("drop", (e) => {
      e.preventDefault();
      col.classList.remove("is-drag-over");
      const dealId = e.dataTransfer?.getData("text/plain");
      if (dealId) moveDealToStage(dealId, stage.id, e.clientX, e.clientY);
    });

    colDeals.forEach((deal) => {
      const card = document.createElement("article");
      card.className = `deal-card${stage.id === "won" ? " is-won" : ""}${deal.isNew ? " deal-card--enter" : ""}`;
      card.draggable = true;
      card.dataset.dealId = deal.id;
      card.innerHTML = `
        <div class="deal-card__top">
          <span class="deal-company">${deal.company}</span>
          <span class="deal-prob">${stage.prob}%</span>
        </div>
        <div class="deal-val">${fmtUSD(deal.value * mult)}</div>
        <div class="deal-foot">
          <span class="deal-owner">${deal.owner}</span>
          ${
            stage.next
              ? `<button type="button" class="advance-btn${stage.next === "won" ? " advance-btn--win" : ""}" data-adv-id="${deal.id}">${stage.action}</button>`
              : `<span class="won-badge">GANADO</span>`
          }
        </div>
      `;

      card.addEventListener("dragstart", (e) => {
        e.dataTransfer?.setData("text/plain", deal.id);
      });

      card.querySelector(".advance-btn")?.addEventListener("click", (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        moveDealToStage(deal.id, stage.next, rect.left + rect.width / 2, rect.top);
      });

      deal.isNew = false;
      col.appendChild(card);
    });

    board.appendChild(col);
  });
}

function moveDealToStage(dealId, targetStage, burstX, burstY) {
  const deal = state.deals.find((d) => d.id === dealId);
  if (!deal || deal.stage === targetStage) return;
  deal.stage = targetStage;
  deal.isNew = true;
  renderAll();

  if (targetStage === "won") {
    const quotaEl = document.getElementById("quotaCard");
    const r = quotaEl?.getBoundingClientRect();
    spawnWinBurst(burstX || (r ? r.left + r.width / 2 : 640), burstY || (r ? r.top + 80 : 200));
    showToast(`Trato cerrado: ${deal.company} (+${fmtUSD(deal.value * PERIODS[state.period].mult)})`);
  } else {
    const st = STAGES.find((s) => s.id === targetStage);
    showToast(`${deal.company} movido a ${st?.name || targetStage}`);
  }
}

function renderFunnel(mult) {
  const host = document.getElementById("funnelBars");
  const totalLbl = document.getElementById("funnelTotalLabel");
  if (!host) return;

  const grandTotal = state.deals.reduce((acc, d) => acc + d.value, 0) * mult;
  if (totalLbl) totalLbl.textContent = `${fmtUSD(grandTotal)} totales`;

  const stageTotals = STAGES.map((st) => {
    const items = state.deals.filter((d) => d.stage === st.id);
    const val = items.reduce((a, d) => a + d.value, 0) * mult;
    return { ...st, count: items.length, val };
  });
  const maxVal = Math.max(...stageTotals.map((s) => s.val), 1);

  host.innerHTML = "";
  stageTotals.forEach((st) => {
    const pct = Math.max(10, Math.round((st.val / maxVal) * 100));
    const row = document.createElement("div");
    row.className = "funnel-row";
    row.innerHTML = `
      <div class="funnel-row__top">
        <span>${st.name} (${st.count})</span>
        <span>${fmtUSD(st.val)}</span>
      </div>
      <div class="funnel-track">
        <div class="funnel-fill" style="width:${pct}%; background:${st.color}"></div>
      </div>
    `;
    host.appendChild(row);
  });
}

function renderReps(mult) {
  const host = document.getElementById("repsList");
  if (!host) return;

  const map = new Map();
  state.deals.forEach((d) => {
    const entry = map.get(d.owner) || { name: d.owner, won: 0, dealsWon: 0, active: 0 };
    if (d.stage === "won") {
      entry.won += d.value * mult;
      entry.dealsWon += 1;
    } else {
      entry.active += 1;
    }
    map.set(d.owner, entry);
  });

  const sorted = Array.from(map.values()).sort((a, b) => b.won - a.won);
  host.innerHTML = "";
  sorted.forEach((rep) => {
    const initials = rep.name.split(" ").map((w) => w[0]).join("");
    const row = document.createElement("div");
    row.className = "rep-row";
    row.innerHTML = `
      <div class="rep-avatar">${initials}</div>
      <div class="rep-info">
        <strong>${rep.name}</strong>
        <span>${rep.dealsWon} ${rep.dealsWon === 1 ? "ganado" : "ganados"} · ${rep.active} en curso</span>
      </div>
      <div class="rep-val">${fmtUSD(rep.won)}</div>
    `;
    host.appendChild(row);
  });
}

/* ==========================================================================
   3. Controles: Período, 3 Paletas Solares, Modo Noche y Modal Nuevo Trato
   ========================================================================== */
function initControls() {
  const periodBtns = Array.from(document.querySelectorAll(".period-btn"));
  periodBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.period = btn.dataset.period || "q4";
      periodBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      renderAll();
    });
  });

  const solarDots = Array.from(document.querySelectorAll(".solar-dot"));
  solarDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      state.solar = dot.dataset.solarId || "mandarina";
      document.documentElement.dataset.solar = state.solar;
      solarDots.forEach((d) => d.classList.toggle("is-active", d === dot));
    });
  });

  const themeBtn = document.getElementById("themeToggleBtn");
  const themeLbl = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const sunSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2M20 12h2m-15.66 5.66-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  themeBtn?.addEventListener("click", () => {
    state.tema = state.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = state.tema;
    const dark = state.tema === "oscuro";
    if (themeLbl) themeLbl.textContent = dark ? "Día" : "Noche";
    if (themeIcon) themeIcon.innerHTML = dark ? sunSvg : moonSvg;
  });

  // Modal Nuevo Trato
  const modal = document.getElementById("dealModal");
  const openBtn = document.getElementById("newDealBtn");
  const closeBtn = document.getElementById("closeDealModal");
  const form = document.getElementById("dealForm");

  const closeModal = () => { if (modal) modal.hidden = true; };
  openBtn?.addEventListener("click", () => { if (modal) modal.hidden = false; });
  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const company = document.getElementById("dealCompany")?.value.trim() || "Nuevo Cliente";
    const value = Math.max(1000, Number(document.getElementById("dealValue")?.value || 15000));
    const stage = document.getElementById("dealStage")?.value || "proposal";
    const owner = document.getElementById("dealOwner")?.value || "Elena Ríos";

    state.deals.unshift({
      id: `d-${Date.now()}`,
      company,
      value,
      stage,
      owner,
      isNew: true,
    });

    closeModal();
    renderAll();
    showToast(`Oportunidad creada: ${company} (${fmtUSD(value)})`);
  });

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

initControls();
renderAll();
