// OpenDev UI Studio — Demo Estilo #4: Thematic Realism (Vectra Cargo — Datos Sintéticos)

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   1. Selector de Rubro Industrial (Marítimo / Aviación / Energía)
   ========================================================================== */
function initRubroSwitcher() {
  const html = document.documentElement;
  const btns = Array.from(document.querySelectorAll(".rubro-btn"));

  function setRubro(id) {
    html.dataset.rubro = id;
    btns.forEach((b) => b.classList.toggle("is-active", b.dataset.rubroId === id));
    try { localStorage.setItem("opendev-real-rubro", id); } catch {}
  }

  btns.forEach((b) => b.addEventListener("click", () => setRubro(b.dataset.rubroId || "maritime")));
  try {
    const saved = localStorage.getItem("opendev-real-rubro");
    if (saved) setRubro(saved);
  } catch {}
}

/* ==========================================================================
   2. Hero Scroll-Driven + Simulador Manual + Parallax Marítimo + Scroll Text Reveal
   ========================================================================== */
function initScrollChoreography() {
  const hero = document.getElementById("hero");
  const scrub = document.getElementById("heroScrubInput");
  const scrubVal = document.getElementById("heroProgressVal");
  const shortsea = document.getElementById("shortsea");
  const revealPara = document.getElementById("scrollRevealText");

  let manualOverride = false;
  let revealWords = [];

  if (revealPara) {
    const text = revealPara.textContent.trim();
    revealPara.innerHTML = text
      .split(/\s+/)
      .map((w) => `<span class="reveal-word">${w}</span>`)
      .join(" ");
    revealWords = Array.from(revealPara.querySelectorAll(".reveal-word"));
  }

  function applyHeroProgress(p) {
    const clamped = Math.max(0, Math.min(1, p));
    if (hero) hero.style.setProperty("--hero-p", clamped.toFixed(4));
    if (scrub && !manualOverride) scrub.value = String(Math.round(clamped * 100));
    if (scrubVal) scrubVal.textContent = `${Math.round(clamped * 100)}%`;
  }

  scrub?.addEventListener("input", () => {
    manualOverride = true;
    applyHeroProgress(Number(scrub.value) / 100);
  });

  let ticking = false;
  function updateOnScroll() {
    ticking = false;
    if (reducedMotion) return;

    if (hero) {
      const r = hero.getBoundingClientRect();
      if (window.scrollY > 12) manualOverride = false;
      if (!manualOverride) {
        const p = Math.max(0, Math.min(1, -r.top / Math.max(r.height * 0.72, 1)));
        applyHeroProgress(p);
      }
    }

    if (shortsea) {
      const r = shortsea.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const sp = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      shortsea.style.setProperty("--ship-p", sp.toFixed(4));
    }

    if (revealPara && revealWords.length > 0) {
      const r = revealPara.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const prog = Math.max(0.18, Math.min(1, (vh * 0.88 - r.top) / (vh * 0.56)));
      const litCount = Math.ceil(prog * revealWords.length);
      revealWords.forEach((span, idx) => span.classList.toggle("is-lit", idx < litCount));
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();
}

/* ==========================================================================
   3. Divisiones de Servicio + Cotizador Funcional Real de Rutas
   ========================================================================== */
function initQuoteAndServices() {
  const pillars = Array.from(document.querySelectorAll(".pillar"));
  const modeTabs = Array.from(document.querySelectorAll(".mode-tab"));
  const modeTag = document.getElementById("quoteModeTag");
  const originEl = document.getElementById("originSelect");
  const destEl = document.getElementById("destSelect");
  const weightEl = document.getElementById("weightRange");
  const weightDisp = document.getElementById("weightDisplay");
  const priceOut = document.getElementById("priceOutput");
  const daysOut = document.getElementById("daysOutput");
  const co2Out = document.getElementById("co2Output");
  const form = document.getElementById("quoteForm");
  const confirmEl = document.getElementById("quoteConfirm");

  const MODE_META = {
    road: { label: "CARRETERA FTL", mult: 1.0, days: "3–4 días", co2Factor: 0.000072 },
    sea: { label: "MARÍTIMO SHORT-SEA", mult: 0.78, days: "5–6 días", co2Factor: 0.000038 },
    air: { label: "AÉREO EXPRESS", mult: 2.15, days: "18–24 h", co2Factor: 0.00024 },
  };

  const ROUTE_KM = {
    "VLP-BUE": 1480, "VLP-BOG": 4210, "VLP-MTY": 6520, "VLP-SCL": 135,
    "CLL-BUE": 3180, "CLL-BOG": 1910, "CLL-MTY": 4420, "CLL-SCL": 2480,
    "ZLO-BUE": 7150, "ZLO-BOG": 3190, "ZLO-MTY": 960,  "ZLO-SCL": 6420,
    "CTG-BUE": 5120, "CTG-BOG": 1060, "CTG-MTY": 2860, "CTG-SCL": 4680,
  };

  let activeMode = "road";

  function recalc() {
    const o = originEl?.value || "VLP";
    const d = destEl?.value || "BUE";
    const kg = Number(weightEl?.value || 12000);
    const km = ROUTE_KM[`${o}-${d}`] || 1480;
    const meta = MODE_META[activeMode] || MODE_META.road;

    const base = (520 + km * 0.72 + kg * 0.036) * meta.mult;
    const low = Math.round(base / 20) * 20;
    const high = Math.round((base * 1.21) / 20) * 20;
    const co2 = ((km * kg * meta.co2Factor) / 1000).toFixed(2);

    if (weightDisp) weightDisp.textContent = `${kg.toLocaleString("en-US")} kg`;
    if (priceOut) priceOut.textContent = `$${low.toLocaleString("en-US")} – $${high.toLocaleString("en-US")}`;
    if (daysOut) daysOut.textContent = meta.days;
    if (co2Out) co2Out.textContent = `${co2} t`;
    if (modeTag) modeTag.textContent = meta.label;
  }

  function setMode(mode) {
    if (!MODE_META[mode]) return;
    activeMode = mode;
    modeTabs.forEach((t) => t.classList.toggle("is-active", t.dataset.mode === mode));
    pillars.forEach((p) => {
      const act = p.dataset.service === mode;
      p.classList.toggle("is-active", act);
      p.setAttribute("aria-selected", String(act));
    });
    if (confirmEl) confirmEl.textContent = "";
    recalc();
  }

  modeTabs.forEach((t) => t.addEventListener("click", () => setMode(t.dataset.mode || "road")));
  pillars.forEach((p) => p.addEventListener("click", () => setMode(p.dataset.service || "road")));
  originEl?.addEventListener("change", recalc);
  destEl?.addEventListener("change", recalc);
  weightEl?.addEventListener("input", recalc);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const ref = `VC-2027-${Math.floor(1000 + Math.random() * 8999)}`;
    if (confirmEl) {
      confirmEl.textContent = `Cotización registrada · Ref ${ref} · Respuesta operativa en < 38 s.`;
    }
  });

  recalc();
}

/* ==========================================================================
   4. Reveal Seguro + Copiar Comando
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

initRubroSwitcher();
initScrollChoreography();
initQuoteAndServices();
initExtras();
