// OpenDev UI Studio — Demo Estilo #5: Kinetic Sport (STRIDE LAB X9)

const COLORWAYS = {
  volt: "VOLT LIME",
  solar: "SOLAR ORANGE",
  hyper: "HYPER CYAN",
  crimson: "CRIMSON TRACK",
};
const CW_KEYS = Object.keys(COLORWAYS);

const ZONES = {
  plate: {
    title: "Placa de Carbono Split-Curve",
    desc: "Rigidez torsional longitudinal que impulsa el despegue en cada transición del antepié.",
  },
  foam: {
    title: "Espuma Supercrítica Nitro-Core",
    desc: "Doble densidad con 92.4% de retorno energético y absorción de impacto en kilómetros finales.",
  },
  mesh: {
    title: "Malla Aero Monofilamento",
    desc: "Ajuste anatómico ultraligero que bloquea el mediopié y evacua calor a alta velocidad.",
  },
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================================
   1. Selector de 4 Colorways Deportivos
   ========================================================================== */
function initColorways() {
  const html = document.documentElement;
  const btns = Array.from(document.querySelectorAll(".cw-btn"));
  const label = document.getElementById("colorwayLabel");
  const cycleBtn = document.getElementById("cycleCwBtn");

  let current = "volt";

  function setCw(id) {
    if (!COLORWAYS[id]) return;
    current = id;
    html.dataset.colorway = id;
    btns.forEach((b) => b.classList.toggle("is-active", b.dataset.cw === id));
    if (label) label.textContent = `COLORWAY: ${COLORWAYS[id]}`;
    try { localStorage.setItem("opendev-kinetic-cw", id); } catch {}
  }

  btns.forEach((b) => b.addEventListener("click", () => setCw(b.dataset.cw)));
  cycleBtn?.addEventListener("click", () => {
    const next = CW_KEYS[(CW_KEYS.indexOf(current) + 1) % CW_KEYS.length];
    setCw(next);
  });

  try {
    const saved = localStorage.getItem("opendev-kinetic-cw");
    if (saved && COLORWAYS[saved]) setCw(saved);
  } catch {}
}

/* ==========================================================================
   2. Micro-Tilt 3D del Prototipo Fotorrealista + Zonas Técnicas
   ========================================================================== */
function initShoeStage() {
  const stage = document.getElementById("shoeStage");
  const target = document.getElementById("shoeTiltTarget");
  const bgType = document.getElementById("stageBgType");
  const hsBtns = Array.from(document.querySelectorAll(".hs-btn"));
  const zTitle = document.getElementById("zoneTitle");
  const zDesc = document.getElementById("zoneDesc");

  if (stage && target && !reducedMotion) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      target.style.transform =
        `perspective(950px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg) translate3d(${(px * 14).toFixed(1)}px, ${(py * 10).toFixed(1)}px, 14px)`;
      if (bgType) {
        bgType.style.transform = `translate(calc(-50% - ${(px * 22).toFixed(1)}px), calc(-50% - ${(py * 12).toFixed(1)}px))`;
      }
    });

    stage.addEventListener("pointerleave", () => {
      target.style.transform = "";
      if (bgType) bgType.style.transform = "translate(-50%, -50%)";
    });
  }

  hsBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.zone || "plate";
      const meta = ZONES[key];
      hsBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (meta && zTitle) zTitle.textContent = meta.title;
      if (meta && zDesc) zDesc.textContent = meta.desc;
    });
  });
}

/* ==========================================================================
   3. Simulador Interactivo de Ritmo, Cadencia y Ganancia
   ========================================================================== */
function initPaceSimulator() {
  const distBtns = Array.from(document.querySelectorAll(".dist-btn"));
  const distBadge = document.getElementById("distBadge");
  const slider = document.getElementById("paceSlider");
  const paceDisplay = document.getElementById("paceDisplay");
  const finishOut = document.getElementById("finishTimeOut");
  const cadenceOut = document.getElementById("cadenceOut");
  const gainOut = document.getElementById("gainOut");
  const energyVal = document.getElementById("energyVal");
  const energyFill = document.getElementById("energyFill");
  const cadencePct = document.getElementById("cadencePct");
  const cadenceFill = document.getElementById("cadenceFill");
  const propVal = document.getElementById("propulsionVal");
  const propFill = document.getElementById("propulsionFill");

  let km = 21.0975;

  function fmtHMS(totalSeconds) {
    const s = Math.round(totalSeconds);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
  }

  function update() {
    const paceSec = Number(slider?.value || 245); // segundos por km
    const pMin = Math.floor(paceSec / 60);
    const pSec = paceSec % 60;
    if (paceDisplay) paceDisplay.textContent = `${pMin}:${String(pSec).padStart(2, "0")} /km`;

    const totalSec = km * paceSec;
    const gainSec = Math.max(12, Math.round(totalSec * 0.027));
    const speedRatio = Math.max(0, Math.min(1, (360 - paceSec) / 180));
    const spm = Math.round(170 + speedRatio * 24);
    const energy = Math.round(86 + speedRatio * 9);
    const cadScore = Math.round(80 + speedRatio * 16);
    const propScore = Math.round(84 + speedRatio * 14);

    if (finishOut) finishOut.textContent = fmtHMS(totalSec - gainSec);
    if (cadenceOut) cadenceOut.textContent = `${spm} spm`;
    const gm = Math.floor(gainSec / 60);
    const gs = gainSec % 60;
    if (gainOut) gainOut.textContent = gm > 0 ? `-${gm}m ${String(gs).padStart(2, "0")}s` : `-${gs}s`;

    if (energyVal) energyVal.textContent = `${energy}%`;
    if (energyFill) energyFill.style.width = `${energy}%`;
    if (cadencePct) cadencePct.textContent = `${cadScore}%`;
    if (cadenceFill) cadenceFill.style.width = `${cadScore}%`;
    if (propVal) propVal.textContent = `${propScore}%`;
    if (propFill) propFill.style.width = `${propScore}%`;
  }

  distBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      km = Number(btn.dataset.km || 21.0975);
      distBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (distBadge) distBadge.textContent = btn.dataset.label || "";
      update();
    });
  });

  slider?.addEventListener("input", update);
  update();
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

initColorways();
initShoeStage();
initPaceSimulator();
initExtras();
