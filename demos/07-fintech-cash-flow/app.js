// OpenDev UI Studio — Estilo #7: Fintech & Cash Flow (CLARVA PAY · Datos Sintéticos)

const state = {
  tema: "claro",
  balance: 48290.5,
  inflow: 28450,
  outflow: 16040,
  frozen: false,
  limit: 10000,
  txFilter: "all",
  activeMonth: 5,
  months: [
    { label: "Ene", in: 21400, out: 14200 },
    { label: "Feb", in: 23800, out: 13900 },
    { label: "Mar", in: 25100, out: 15800 },
    { label: "Abr", in: 24300, out: 14600 },
    { label: "May", in: 26900, out: 15400 },
    { label: "Jun", in: 28450, out: 16040 },
  ],
  approvals: [
    { id: "ap-1", person: "Diego Morales", reason: "Clúster GPU · NubeCloud", amount: 840, approved: false },
    { id: "ap-2", person: "Valeria Cruz", reason: "Vuelo Conferencia UX · AeroLink", amount: 520, approved: false },
    { id: "ap-3", person: "Lucas Navarro", reason: "Licencias Anuales · Figma/IDE", amount: 390, approved: false },
  ],
  transactions: [
    { id: "tx-1", title: "Pago Cliente · Grupo Solis", meta: "Transferencia ACH · Hoy 11:20", amount: 6400, type: "in", isNew: false },
    { id: "tx-2", title: "NubeCloud Infraestructura", meta: "Tarjeta ••8841 · Hoy 09:42", amount: -1280, type: "card", isNew: false },
    { id: "tx-3", title: "Studio Kora Diseño", meta: "Factura #410 · Ayer", amount: -2450, type: "out", isNew: false },
    { id: "tx-4", title: "Suscripción Enterprise · Velo", meta: "Ingreso recurrente · 11 Dic", amount: 4950, type: "in", isNew: false },
    { id: "tx-5", title: "AeroLink Corporativo", meta: "Tarjeta ••8841 · 10 Dic", amount: -740, type: "card", isNew: false },
    { id: "tx-6", title: "Café Solis · Reunión Equipo", meta: "Tarjeta ••8841 · 09 Dic", amount: -115, type: "card", isNew: false },
  ],
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmtMoney = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ==========================================================================
   Toast
   ========================================================================== */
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
   1. Contador Mecánico Rodante (Odometer Dígito a Dígito)
   ========================================================================== */
function renderOdometer(amount) {
  const host = document.getElementById("balanceOdometer");
  if (!host) return;
  const formatted = fmtMoney(Math.max(0, amount));

  // Si la estructura de caracteres coincide, animamos suavemente los rodillos existentes
  const chars = formatted.split("");
  const currentCols = Array.from(host.children);
  const needsRebuild =
    currentCols.length !== chars.length ||
    chars.some((ch, i) => {
      const isDigit = /\d/.test(ch);
      return isDigit !== currentCols[i]?.classList.contains("odo-digit");
    });

  if (needsRebuild) {
    host.innerHTML = "";
    chars.forEach((ch) => {
      if (/\d/.test(ch)) {
        const wrap = document.createElement("span");
        wrap.className = "odo-digit";
        const reel = document.createElement("span");
        reel.className = "odo-reel";
        reel.innerHTML = "0123456789".split("").map((d) => `<span>${d}</span>`).join("");
        wrap.appendChild(reel);
        host.appendChild(wrap);
      } else {
        const sep = document.createElement("span");
        sep.className = "odo-sep";
        sep.textContent = ch;
        host.appendChild(sep);
      }
    });
  }

  requestAnimationFrame(() => {
    let digitIdx = 0;
    Array.from(host.children).forEach((node, i) => {
      const ch = chars[i];
      if (/\d/.test(ch)) {
        const reel = node.querySelector(".odo-reel");
        if (reel) {
          reel.style.transitionDelay = `${digitIdx * 24}ms`;
          reel.style.transform = `translateY(-${Number(ch) * 10}%)`;
        }
        digitIdx += 1;
      }
    });
  });
}

function syncKPIs() {
  renderOdometer(state.balance);
  const inflowEl = document.getElementById("inflowVal");
  const outflowEl = document.getElementById("outflowVal");
  const netEl = document.getElementById("netflowVal");
  const budgetPct = document.getElementById("sidebarBudgetPct");
  const budgetBar = document.getElementById("sidebarBudgetBar");
  const budgetTxt = document.getElementById("sidebarBudgetText");
  const breakTot = document.getElementById("breakdownTotal");

  const net = state.inflow - state.outflow;
  if (inflowEl) inflowEl.textContent = `$${fmtMoney(state.inflow)}`;
  if (outflowEl) outflowEl.textContent = `$${fmtMoney(state.outflow)}`;
  if (netEl) netEl.textContent = `${net >= 0 ? "+" : "-"}$${fmtMoney(Math.abs(net))}`;

  const pct = Math.min(100, Math.round((state.outflow / 25000) * 100));
  if (budgetPct) budgetPct.textContent = `${pct}%`;
  if (budgetBar) budgetBar.style.width = `${pct}%`;
  if (budgetTxt) budgetTxt.textContent = `$${Math.round(state.outflow).toLocaleString("en-US")} de $25,000 USD`;
  if (breakTot) breakTot.textContent = `$${Math.round(state.outflow).toLocaleString("en-US")}`;
}

/* ==========================================================================
   2. Gráfico de Flujo de Caja Semestral
   ========================================================================== */
function renderCashflowChart() {
  const host = document.getElementById("cashflowChart");
  const tooltip = document.getElementById("chartTooltip");
  if (!host) return;

  const maxVal = Math.max(...state.months.flatMap((m) => [m.in, m.out]), 30000);
  host.innerHTML = "";

  state.months.forEach((m, idx) => {
    const col = document.createElement("div");
    col.className = `bar-col${idx === state.activeMonth ? " is-active" : ""}`;
    const inH = Math.max(14, Math.round((m.in / maxVal) * 100));
    const outH = Math.max(12, Math.round((m.out / maxVal) * 100));

    col.innerHTML = `
      <div class="bar-pair">
        <div class="bar bar--in" style="height:${inH}%"></div>
        <div class="bar bar--out" style="height:${outH}%"></div>
      </div>
      <span class="bar-lbl">${m.label}</span>
    `;

    const activate = () => {
      state.activeMonth = idx;
      host.querySelectorAll(".bar-col").forEach((c, i) => c.classList.toggle("is-active", i === idx));
      if (tooltip) {
        tooltip.textContent = `${m.label}: Ingresos $${m.in.toLocaleString("en-US")} · Gastos $${m.out.toLocaleString("en-US")}`;
      }
    };

    col.addEventListener("click", activate);
    col.addEventListener("mouseenter", activate);
    host.appendChild(col);
  });

  const cur = state.months[state.activeMonth];
  if (tooltip && cur) {
    tooltip.textContent = `${cur.label}: Ingresos $${cur.in.toLocaleString("en-US")} · Gastos $${cur.out.toLocaleString("en-US")}`;
  }
}

/* ==========================================================================
   3. Tarjeta Corporativa 3D + Freeze Card + Acabados + Límite
   ========================================================================== */
function initCardStudio() {
  const stage = document.getElementById("cardStage");
  const card = document.getElementById("virtualCard");
  const freezeBtn = document.getElementById("freezeToggle");
  const statusPill = document.getElementById("cardStatusPill");
  const skinDots = Array.from(document.querySelectorAll(".skin-dot"));
  const limitSlider = document.getElementById("limitSlider");
  const limitDisp = document.getElementById("limitDisplay");
  const vcLimit = document.getElementById("vcLimitBadge");

  if (stage && card && !reducedMotion) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.transform = `rotateX(${((0.5 - py) * 11).toFixed(2)}deg) rotateY(${((px - 0.5) * 14).toFixed(2)}deg)`;
    });
    stage.addEventListener("pointerleave", () => { card.style.transform = ""; });
  }

  freezeBtn?.addEventListener("click", () => {
    state.frozen = !state.frozen;
    freezeBtn.setAttribute("aria-checked", String(state.frozen));
    card?.classList.toggle("is-frozen", state.frozen);
    if (statusPill) {
      statusPill.textContent = state.frozen ? "CONGELADA" : "ACTIVA";
      statusPill.classList.toggle("is-frozen", state.frozen);
    }
    showToast(state.frozen ? "Tarjeta ••8841 congelada al instante" : "Tarjeta ••8841 reactivada");
  });

  skinDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const skin = dot.dataset.skin || "cobalto";
      document.documentElement.dataset.cardSkin = skin;
      skinDots.forEach((d) => d.classList.toggle("is-active", d === dot));
    });
  });

  limitSlider?.addEventListener("input", () => {
    state.limit = Number(limitSlider.value);
    const str = `$${state.limit.toLocaleString("en-US")}`;
    if (limitDisp) limitDisp.textContent = str;
    if (vcLimit) vcLimit.textContent = str;
  });
}

/* ==========================================================================
   4. Aprobaciones en 1 Clic + Historial Vivo Filtrable
   ========================================================================== */
function renderApprovals() {
  const host = document.getElementById("approvalsList");
  const counter = document.getElementById("approvalsCounter");
  const badge = document.getElementById("pendingBadge");
  if (!host) return;

  const pending = state.approvals.filter((a) => !a.approved).length;
  if (counter) counter.textContent = pending > 0 ? `${pending} en espera` : "Al día";
  if (badge) {
    badge.textContent = String(pending);
    badge.style.display = pending > 0 ? "inline-block" : "none";
  }

  host.innerHTML = "";
  state.approvals.forEach((item) => {
    const row = document.createElement("div");
    row.className = `approval-item${item.approved ? " is-approved" : ""}`;
    row.innerHTML = `
      <div class="approval-info">
        <strong>${item.person}</strong>
        <span>${item.reason}</span>
      </div>
      <div class="approval-right">
        <span class="approval-amt">$${item.amount.toLocaleString("en-US")}</span>
        ${
          item.approved
            ? `<span class="approved-stamp">APROBADO</span>`
            : `<button type="button" class="approve-btn" data-approve-id="${item.id}">Aprobar</button>`
        }
      </div>
    `;

    row.querySelector(".approve-btn")?.addEventListener("click", () => {
      item.approved = true;
      state.balance -= item.amount;
      state.outflow += item.amount;
      state.months[5].out += item.amount;
      state.transactions.unshift({
        id: `tx-${Date.now()}`,
        title: `${item.person} · ${item.reason}`,
        meta: "Aprobación instantánea · Ahora",
        amount: -item.amount,
        type: "card",
        isNew: true,
      });
      syncKPIs();
      renderCashflowChart();
      renderApprovals();
      renderTransactions();
      showToast(`Aprobado $${item.amount} para ${item.person}`);
    });

    host.appendChild(row);
  });
}

function renderTransactions() {
  const host = document.getElementById("txList");
  if (!host) return;

  const list = state.transactions.filter((tx) => {
    if (state.txFilter === "all") return true;
    if (state.txFilter === "out") return tx.amount < 0;
    return tx.type === state.txFilter;
  });

  host.innerHTML = "";
  list.forEach((tx) => {
    const isIn = tx.amount > 0;
    const initials = tx.title
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");
    const row = document.createElement("div");
    row.className = `tx-row${tx.isNew ? " tx-row--enter" : ""}`;
    row.innerHTML = `
      <div class="tx-avatar${isIn ? " tx-avatar--in" : ""}">${initials}</div>
      <div class="tx-meta">
        <strong>${tx.title}</strong>
        <span>${tx.meta}</span>
      </div>
      <div class="tx-amount${isIn ? " is-in" : ""}">
        ${isIn ? "+" : "-"}$${fmtMoney(Math.abs(tx.amount))}
        <small>${isIn ? "Completado" : "Liquidado"}</small>
      </div>
    `;
    tx.isNew = false;
    host.appendChild(row);
  });
}

function initFiltersAndViews() {
  const filters = Array.from(document.querySelectorAll(".filter-chip"));
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.txFilter = btn.dataset.txFilter || "all";
      filters.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderTransactions();
    });
  });

  const navBtns = Array.from(document.querySelectorAll(".side-link"));
  const heading = document.getElementById("viewHeading");
  const titles = {
    overview: "Resumen de Tesorería",
    cards: "Gestión de Tarjetas",
    approvals: "Cola de Aprobaciones",
    transactions: "Historial de Transacciones",
  };
  const targets = {
    overview: "panelTop",
    cards: "cardStudioSection",
    approvals: "approvalsSection",
    transactions: "transactionsSection",
  };

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view || "overview";
      navBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      if (heading) heading.textContent = titles[view] || titles.overview;

      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("is-highlighted"));
      const targetEl = document.getElementById(targets[view]);
      if (targetEl && view !== "overview") {
        targetEl.classList.add("is-highlighted");
        targetEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
}

/* ==========================================================================
   5. Envío Rápido (Modal) + Depósito Demo + Modo Día/Noche
   ========================================================================== */
function initTransferAndTheme() {
  const modal = document.getElementById("transferModal");
  const openBtn = document.getElementById("openTransferBtn");
  const closeBtn = document.getElementById("closeTransferBtn");
  const depositBtn = document.getElementById("depositDemoBtn");
  const form = document.getElementById("transferForm");
  const amtInput = document.getElementById("transferAmount");
  const amtBtns = Array.from(document.querySelectorAll(".amt-btn"));
  const recSelect = document.getElementById("transferRecipient");

  const themeBtn = document.getElementById("themeToggleBtn");
  const themeLbl = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");

  const sunSvg = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2M20 12h2m-15.66 5.66-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  function applyTheme(t) {
    state.tema = t;
    document.documentElement.dataset.tema = t;
    const isDark = t === "oscuro";
    if (themeLbl) themeLbl.textContent = isDark ? "Día" : "Noche";
    if (themeIcon) themeIcon.innerHTML = isDark ? sunSvg : moonSvg;
    try { localStorage.setItem("opendev-fintech-tema", t); } catch {}
  }

  themeBtn?.addEventListener("click", () => applyTheme(state.tema === "claro" ? "oscuro" : "claro"));

  try {
    const saved = localStorage.getItem("opendev-fintech-tema");
    if (saved === "claro" || saved === "oscuro") applyTheme(saved);
  } catch {}

  const closeModal = () => { if (modal) modal.hidden = true; };
  openBtn?.addEventListener("click", () => { if (modal) modal.hidden = false; });
  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  amtBtns.forEach((b) => {
    b.addEventListener("click", () => {
      amtBtns.forEach((x) => x.classList.toggle("is-active", x === b));
      if (amtInput) amtInput.value = b.dataset.amt || "650";
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = Math.max(10, Number(amtInput?.value || 650));
    const [recipient, type] = (recSelect?.value || "NubeCloud|out").split("|");

    state.balance -= amount;
    state.outflow += amount;
    state.months[5].out += amount;
    state.transactions.unshift({
      id: `tx-${Date.now()}`,
      title: recipient,
      meta: "Transferencia enviada · Ahora",
      amount: -amount,
      type: type || "out",
      isNew: true,
    });

    closeModal();
    syncKPIs();
    renderCashflowChart();
    renderTransactions();
    showToast(`Enviado $${fmtMoney(amount)} a ${recipient}`);
  });

  depositBtn?.addEventListener("click", () => {
    const inc = 1850;
    state.balance += inc;
    state.inflow += inc;
    state.months[5].in += inc;
    state.transactions.unshift({
      id: `tx-${Date.now()}`,
      title: "Abono Factura · Cliente Sintético",
      meta: "Depósito instantáneo · Ahora",
      amount: inc,
      type: "in",
      isNew: true,
    });
    syncKPIs();
    renderCashflowChart();
    renderTransactions();
    showToast(`Ingreso acreditado: +$${fmtMoney(inc)}`);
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

syncKPIs();
renderCashflowChart();
initCardStudio();
renderApprovals();
renderTransactions();
initFiltersAndViews();
initTransferAndTheme();
