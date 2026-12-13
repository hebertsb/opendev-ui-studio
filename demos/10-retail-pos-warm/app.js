// OpenDev UI Studio — Estilo #10: Retail / Bakery / POS (MASA BRAVA · Datos Sintéticos)

const state = {
  tema: "claro",
  obrador: "terracota",
  register: "salon",
  category: "todos",
  service: "Para llevar",
  payment: "Tarjeta",
  nextTicketNum: 1048,
  shiftSales: 1284.5,
  shiftTickets: 74,
  products: [
    {
      id: "p-croissant",
      name: "Croissant Mantequilla",
      short: "Croissant",
      cat: "bolleria",
      tag: "HORNO 08:00",
      sub: "Hojaldre francés 27 capas",
      price: 4.5,
      stock: 9,
      img: "./assets/croissant.svg",
      pos: "center center",
    },
    {
      id: "p-sourdough",
      name: "Hogaza Masa Madre",
      short: "Hogaza",
      cat: "masa-madre",
      tag: "36H FERM.",
      sub: "Trigo molido a piedra 850g",
      price: 8.2,
      stock: 5,
      img: "./assets/sourdough.svg",
      pos: "center center",
    },
    {
      id: "p-flatwhite",
      name: "Flat White Origen",
      short: "Flat White",
      cat: "cafe",
      tag: "ESPECIALIDAD",
      sub: "Doble espresso + leche sedosa",
      price: 4.8,
      stock: 16,
      img: "./assets/coffee.svg",
      pos: "center center",
    },
    {
      id: "p-tart",
      name: "Tarta Pistacho & Berry",
      short: "Tarta Berry",
      cat: "pasteleria",
      tag: "EDICIÓN DÍA",
      sub: "Crema vainilla y frambuesa fresca",
      price: 6.4,
      stock: 3,
      img: "./assets/tart.svg",
      pos: "center center",
    },
    {
      id: "p-almond",
      name: "Croissant Almendra",
      short: "Almendra",
      cat: "bolleria",
      tag: "HORNO #2",
      sub: "Frangipane tostado y miel",
      price: 5.2,
      stock: 3,
      img: "./assets/almond.svg",
      pos: "center center",
    },
    {
      id: "p-combo",
      name: "Combo Mañana Obrador",
      short: "Combo Café",
      cat: "cafe",
      tag: "MÁS PEDIDO",
      sub: "Flat White + pieza recién horneada",
      price: 9.8,
      stock: 9,
      img: "./assets/combo.svg",
      pos: "center center",
    },
  ],
  cart: [
    { productId: "p-croissant", qty: 1 },
    { productId: "p-flatwhite", qty: 1 },
  ],
  hourly: [
    { hour: "08h", val: 142 },
    { hour: "09h", val: 218 },
    { hour: "10h", val: 268 },
    { hour: "11h", val: 224 },
    { hour: "12h", val: 196 },
    { hour: "13h", val: 148 },
    { hour: "14h", val: 88.5, current: true },
  ],
  recentTickets: [
    { num: 1047, desc: "2× Hogaza Masa Madre · 1× Flat White", method: "Tarjeta", service: "Para llevar", total: 22.9, time: "14:18", isNew: false },
    { num: 1046, desc: "1× Tarta Pistacho · 2× Croissant", method: "QR", service: "Mesa Salón", total: 16.63, time: "14:11", isNew: false },
    { num: 1045, desc: "2× Combo Mañana Obrador", method: "Efectivo", service: "Para llevar", total: 21.17, time: "14:02", isNew: false },
  ],
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmtMoney = (n) => `$${n.toFixed(2)}`;
const fmtBigMoney = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

let toastTimer = 0;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2300);
}

function animateFlyToCart(sourceEl, label) {
  const targetEl = document.getElementById("cartTarget");
  if (reducedMotion || !sourceEl || !targetEl) return;
  const s = sourceEl.getBoundingClientRect();
  const t = targetEl.getBoundingClientRect();
  const chip = document.createElement("div");
  chip.className = "fly-chip";
  chip.textContent = `+1 ${label}`;
  chip.style.left = `${s.left + s.width * 0.5}px`;
  chip.style.top = `${s.top + s.height * 0.35}px`;
  document.body.appendChild(chip);

  const dx = t.left + t.width * 0.5 - (s.left + s.width * 0.5);
  const dy = t.top + 16 - (s.top + s.height * 0.35);

  const anim = chip.animate(
    [
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 - 38}px)) scale(1.06)`, opacity: 0.96, offset: 0.5 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.72)`, opacity: 0.08 },
    ],
    { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );
  anim.onfinish = () => {
    chip.remove();
    targetEl.classList.remove("is-bump");
    void targetEl.offsetWidth;
    targetEl.classList.add("is-bump");
  };
}

function getCartQty(productId) {
  return state.cart.find((c) => c.productId === productId)?.qty || 0;
}

function addProductToCart(productId, cardEl) {
  const prod = state.products.find((p) => p.id === productId);
  if (!prod) return;
  const inCart = getCartQty(productId);
  if (prod.stock - inCart <= 0) {
    showToast(`Sin stock disponible de ${prod.short}. Pulsa "Hornear lote".`);
    return;
  }

  const existing = state.cart.find((c) => c.productId === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ productId, qty: 1 });

  animateFlyToCart(cardEl, prod.short);
  renderCatalog();
  renderOrder();
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex((c) => c.productId === productId);
  if (idx === -1) return;
  const prod = state.products.find((p) => p.id === productId);
  const next = state.cart[idx].qty + delta;
  if (next <= 0) {
    state.cart.splice(idx, 1);
  } else if (prod && next <= prod.stock) {
    state.cart[idx].qty = next;
  }
  renderCatalog();
  renderOrder();
}

/* ==========================================================================
   Renderers: KPIs, Catálogo, Comanda, Ventas por Hora y Últimos Tickets
   ========================================================================== */
function renderKPIs() {
  const avg = state.shiftTickets > 0 ? state.shiftSales / state.shiftTickets : 0;
  const totalStock = state.products.reduce((s, p) => s + p.stock, 0);
  const lowItems = state.products.filter((p) => p.stock <= 3);

  document.getElementById("kpiSales").textContent = fmtBigMoney(state.shiftSales);
  document.getElementById("kpiTickets").textContent = String(state.shiftTickets);
  document.getElementById("lastTicketPill").textContent = `#${state.nextTicketNum - 1}`;
  document.getElementById("kpiAvg").textContent = fmtMoney(avg);
  document.getElementById("kpiStockTotal").textContent = `${totalStock} u.`;

  const alertPill = document.getElementById("stockAlertPill");
  const stockSub = document.getElementById("kpiStockSub");
  if (lowItems.length > 0) {
    alertPill.textContent = `${lowItems.length} ${lowItems.length === 1 ? "bajo" : "bajos"}`;
    alertPill.className = "pill-warn";
    stockSub.textContent = `Reponer: ${lowItems.map((p) => p.short).slice(0, 2).join(" y ")}`;
  } else {
    alertPill.textContent = "Óptimo";
    alertPill.className = "pill-ok";
    stockSub.textContent = "Vitrina recién horneada al 100%";
  }
}

function renderCatalog(highlightRestock = false) {
  const host = document.getElementById("productGrid");
  if (!host) return;
  const list = state.category === "todos"
    ? state.products
    : state.products.filter((p) => p.cat === state.category);

  host.innerHTML = "";
  list.forEach((p) => {
    const remaining = Math.max(0, p.stock - getCartQty(p.id));
    const badgeCls = remaining === 0 ? "is-out" : remaining <= 3 ? "is-low" : "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `product-card${highlightRestock ? " is-restocked" : ""}`;
    btn.dataset.productId = p.id;
    btn.innerHTML = `
      <div class="product-media">
        <img src="${p.img}" alt="${p.name}" style="object-position:${p.pos}" />
        <span class="stock-badge ${badgeCls}">${remaining === 0 ? "Agotado" : `Quedan ${remaining}`}</span>
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="product-body">
        <span class="product-title">${p.name}</span>
        <span class="product-sub">${p.sub}</span>
        <div class="product-foot">
          <span class="product-price">${fmtMoney(p.price)}</span>
          <span class="add-pill">+ Sumar</span>
        </div>
      </div>
    `;
    btn.addEventListener("click", () => addProductToCart(p.id, btn));
    host.appendChild(btn);
  });
}

function renderOrder() {
  const host = document.getElementById("orderItems");
  if (!host) return;
  const totalItems = state.cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById("orderNumberTitle").textContent = `Pedido #${state.nextTicketNum}`;
  document.getElementById("cartCountPill").textContent = `${totalItems} ${totalItems === 1 ? "ítem" : "ítems"}`;

  let subtotal = 0;
  host.innerHTML = "";

  if (state.cart.length === 0) {
    host.innerHTML = `<div class="order-empty">Toca cualquier pieza de la vitrina para armar la comanda.</div>`;
  } else {
    state.cart.forEach((item) => {
      const p = state.products.find((pr) => pr.id === item.productId);
      if (!p) return;
      const lineTotal = p.price * item.qty;
      subtotal += lineTotal;

      const row = document.createElement("div");
      row.className = "order-line";
      row.innerHTML = `
        <img class="order-thumb" src="${p.img}" alt="${p.name}" style="object-position:${p.pos}" />
        <div class="order-info">
          <strong>${p.name}</strong>
          <span>${fmtMoney(p.price)} c/u · ${fmtMoney(lineTotal)}</span>
        </div>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" data-qty-dec="${p.id}" aria-label="Restar">-</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-inc="${p.id}" aria-label="Sumar">+</button>
        </div>
      `;
      row.querySelector("[data-qty-dec]")?.addEventListener("click", () => updateCartQty(p.id, -1));
      row.querySelector("[data-qty-inc]")?.addEventListener("click", () => updateCartQty(p.id, 1));
      host.appendChild(row);
    });
  }

  const tax = subtotal * 0.08;
  const grand = subtotal + tax;
  document.getElementById("subTotalVal").textContent = fmtMoney(subtotal);
  document.getElementById("taxVal").textContent = fmtMoney(tax);
  document.getElementById("grandTotalVal").textContent = fmtMoney(grand);

  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutLbl = document.getElementById("checkoutBtnLabel");
  if (checkoutLbl) checkoutLbl.textContent = `Cobrar ${fmtMoney(grand)}`;
  if (checkoutBtn) checkoutBtn.disabled = state.cart.length === 0;
}

function renderHourly() {
  const host = document.getElementById("hourlyBars");
  if (!host) return;
  const maxVal = Math.max(...state.hourly.map((h) => h.val), 1);
  const peak = state.hourly.reduce((best, cur) => (cur.val > best.val ? cur : best), state.hourly[0]);
  document.getElementById("peakHourPill").textContent = `Pico ${peak.hour} · $${Math.round(peak.val)}`;

  host.innerHTML = "";
  state.hourly.forEach((h) => {
    const pct = Math.max(14, Math.round((h.val / maxVal) * 100));
    const col = document.createElement("div");
    col.className = `hour-col${h.current ? " is-current" : ""}`;
    col.innerHTML = `
      <span class="hour-val">$${Math.round(h.val)}</span>
      <div class="hour-bar-wrap">
        <div class="hour-bar" style="height:${pct}%"></div>
      </div>
      <span class="hour-lbl">${h.hour}</span>
    `;
    host.appendChild(col);
  });
}

function renderRecentTickets() {
  const host = document.getElementById("recentList");
  if (!host) return;
  host.innerHTML = "";

  state.recentTickets.slice(0, 4).forEach((t) => {
    const row = document.createElement("div");
    row.className = `recent-row${t.isNew ? " is-new" : ""}`;
    row.innerHTML = `
      <div class="recent-left">
        <strong>Ticket #${t.num} · ${t.service}</strong>
        <span>${t.desc}</span>
      </div>
      <div class="recent-right">
        <strong>${fmtMoney(t.total)}</strong>
        <span>${t.method} · ${t.time}</span>
      </div>
    `;
    t.isNew = false;
    host.appendChild(row);
  });
}

function completeCheckout() {
  if (state.cart.length === 0) return;

  const lines = [];
  let subtotal = 0;
  state.cart.forEach((item) => {
    const p = state.products.find((pr) => pr.id === item.productId);
    if (!p) return;
    p.stock = Math.max(0, p.stock - item.qty);
    const totalLine = p.price * item.qty;
    subtotal += totalLine;
    lines.push({ name: `${item.qty}× ${p.short}`, total: totalLine });
  });

  const grand = subtotal * 1.08;
  const ticketNum = state.nextTicketNum;
  state.nextTicketNum += 1;
  state.shiftSales += grand;
  state.shiftTickets += 1;

  const currentSlot = state.hourly.find((h) => h.current);
  if (currentSlot) currentSlot.val += grand;

  const d = new Date();
  const timeStr = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  state.recentTickets.unshift({
    num: ticketNum,
    desc: lines.map((l) => l.name).join(" · "),
    method: state.payment,
    service: state.service,
    total: grand,
    time: timeStr,
    isNew: true,
  });

  // Rellenar modal del ticket digital animado
  document.getElementById("receiptTitle").textContent = `Ticket #${ticketNum}`;
  document.getElementById("receiptMeta").textContent = `${state.service} · Pagado con ${state.payment}`;
  const rLines = document.getElementById("receiptLines");
  rLines.innerHTML = lines
    .map((l) => `<div class="receipt-line"><span>${l.name}</span><span>${fmtMoney(l.total)}</span></div>`)
    .join("") + `<div class="receipt-line"><span>Impuesto (8%)</span><span>${fmtMoney(subtotal * 0.08)}</span></div>`;
  document.getElementById("receiptTotal").textContent = fmtMoney(grand);
  document.getElementById("receiptModal").hidden = false;

  state.cart = [];
  renderAll();
  showToast(`Cobro completado · Ticket #${ticketNum} (${fmtMoney(grand)})`);
}

function bakeBatchRestock() {
  state.products.forEach((p) => { p.stock += 6; });
  renderKPIs();
  renderCatalog(true);
  showToast("Lote recién horneado (+6 u. añadidas a toda la vitrina)");
}

function renderAll() {
  renderKPIs();
  renderCatalog();
  renderOrder();
  renderHourly();
  renderRecentTickets();
}

function initControls() {
  document.querySelectorAll(".reg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.register = btn.dataset.register || "salon";
      document.querySelectorAll(".reg-btn").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      showToast(`Caja activa: ${btn.textContent.trim()}`);
    });
  });

  document.querySelectorAll(".pal-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.obrador = dot.dataset.palId || "terracota";
      document.documentElement.dataset.obrador = state.obrador;
      document.querySelectorAll(".pal-dot").forEach((d) => d.classList.toggle("is-active", d === dot));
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
    if (themeLbl) themeLbl.textContent = dark ? "Día" : "Noche";
    if (themeIcon) themeIcon.innerHTML = dark ? sunSvg : moonSvg;
  });

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat || "todos";
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderCatalog();
    });
  });

  document.querySelectorAll(".svc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.service = btn.dataset.service || "Para llevar";
      document.querySelectorAll(".svc-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  document.querySelectorAll(".pay-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.payment = btn.dataset.pay || "Tarjeta";
      document.querySelectorAll(".pay-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  document.getElementById("bakeBatchBtn")?.addEventListener("click", bakeBatchRestock);
  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    state.cart = [];
    renderCatalog();
    renderOrder();
  });
  document.getElementById("checkoutBtn")?.addEventListener("click", completeCheckout);

  const modal = document.getElementById("receiptModal");
  const closeModal = () => { if (modal) modal.hidden = true; };
  document.getElementById("closeReceiptBtn")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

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
