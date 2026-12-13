// OpenDev UI Studio v2.0.0 — Galería Showcase Interactiva (DOM seguro sin inyección HTML)

const INSTALL_CMDS = {
  win: "irm https://raw.githubusercontent.com/hebertsb/opendev-ui-studio/main/install.ps1 | iex",
  unix: "curl -fsSL https://raw.githubusercontent.com/hebertsb/opendev-ui-studio/main/install.sh | bash",
};

const state = {
  styles: [],
  filter: "all",
  query: "",
  featuredIndex: 0,
  tema: "claro",
};

let toastTimer = 0;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2300);
}

// Validación defensiva de rutas locales relativas (bloquea esquemas peligrosos)
function safeLocalPath(p) {
  if (typeof p !== "string") return "";
  const cleaned = p.replace(/^\/+/, "");
  if (/^(demos|assets)\/[a-z0-9\-_/.]+$/i.test(cleaned) && !cleaned.includes("..")) {
    return `./${cleaned}`;
  }
  return "";
}

function padNum(n) {
  return String(n).padStart(2, "0");
}

function categoryLabel(cat) {
  return cat === "dashboard" ? "Dashboard" : "Web & Landing";
}

function buildStylePrompt(style, brandName, industry, hex) {
  const skillName = (style.skill || "").split("/").pop() || style.id;
  const cleanBrand = (brandName || "Mi Marca").trim() || "Mi Marca";
  const cleanInd = (industry || "Producto digital").trim() || "Producto digital";
  const cleanHex = /^#[0-9A-Fa-f]{6}$/.test(hex || "") ? hex.toUpperCase() : "#2563EB";
  return [
    `Diseña la interfaz de "${cleanBrand}" (${cleanInd}) usando el Estilo #${padNum(style.number)} (${style.name}) de OpenDev UI Studio junto con la skill \`client-brand-adapter\`.`,
    `- Skill base: \`${skillName}\` + \`client-brand-adapter\`.`,
    `- Color de marca principal: ${cleanHex} (deriva paleta WCAG AA + modo Día/Noche sin parpadeo).`,
    `- Mantén las piezas interactivas reales del estilo, cero emojis como íconos y datos 100% reales del negocio.`,
    `- Verifica visualmente en Escritorio (1440×900) y Móvil (393×852) comprobando overflowX = 0px y cero errores en consola.`,
  ].join("\n");
}

/* ==========================================================================
   1. Reproductor Cinema Destacado
   ========================================================================== */
function setFeaturedStyle(idx) {
  const st = state.styles[idx];
  if (!st) return;
  state.featuredIndex = idx;

  const label = document.getElementById("cinemaLabel");
  if (label) label.textContent = `${padNum(st.number)} · ${st.name}`;

  const link = document.getElementById("heroOpenDemoLink");
  const safeDemo = safeLocalPath(st.demoPath);
  if (link && safeDemo) link.href = safeDemo;

  const video = document.getElementById("heroVideo");
  const safeMp4 = safeLocalPath(st.media?.mp4);
  const safePoster = safeLocalPath(st.media?.cover);
  if (video && safeMp4) {
    if (safePoster) video.poster = safePoster;
    video.src = safeMp4;
    video.play().catch(() => {});
  }

  document.querySelectorAll(".c-pill").forEach((b, i) => {
    const act = i === idx;
    b.classList.toggle("is-active", act);
    b.setAttribute("aria-selected", String(act));
  });
}

function renderCinemaPills() {
  const host = document.getElementById("cinemaPills");
  if (!host) return;
  host.textContent = "";

  state.styles.forEach((st, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `c-pill${idx === state.featuredIndex ? " is-active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(idx === state.featuredIndex));
    btn.textContent = padNum(st.number);
    btn.title = `${padNum(st.number)} · ${st.name}`;
    btn.addEventListener("click", () => setFeaturedStyle(idx));
    host.appendChild(btn);
  });
}

/* ==========================================================================
   2. Galería de 12 Tarjetas con Video Lazy en Hover + Modal Interactivo
   ========================================================================== */
function openDemoModal(st) {
  const modal = document.getElementById("demoModal");
  const iframe = document.getElementById("demoIframe");
  const title = document.getElementById("demoModalTitle");
  const cat = document.getElementById("demoModalCat");
  const ext = document.getElementById("demoModalExternal");
  const stage = document.getElementById("demoStage");
  const safeDemo = safeLocalPath(st.demoPath);
  if (!modal || !iframe || !safeDemo) return;

  if (title) title.textContent = `${padNum(st.number)} · ${st.name}`;
  if (cat) cat.textContent = `DEMO INTERACTIVA EN VIVO · ${categoryLabel(st.category).toUpperCase()}`;
  if (ext) ext.href = safeDemo;
  stage?.classList.remove("is-mobile");
  document.querySelectorAll(".vp-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.vp === "desktop"));

  iframe.src = safeDemo;
  modal.hidden = false;
}

function closeDemoModal() {
  const modal = document.getElementById("demoModal");
  const iframe = document.getElementById("demoIframe");
  if (modal) modal.hidden = true;
  if (iframe) iframe.src = "about:blank";
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.textContent = "";

  const q = state.query.trim().toLowerCase();
  const filtered = state.styles.filter((st) => {
    if (state.filter !== "all" && st.category !== state.filter) return false;
    if (!q) return true;
    const hay = `${st.number} ${st.name} ${st.category} ${(st.highlights || []).join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "eyebrow";
    empty.textContent = "No hay estilos que coincidan con la búsqueda.";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((st) => {
    const card = document.createElement("article");
    card.className = "style-card";
    card.dataset.styleId = st.id;

    // Bloque visual (poster + video lazy al hover)
    const media = document.createElement("div");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = safeLocalPath(st.media?.cover || st.media?.desktop);
    img.alt = `Vista previa de ${st.name}`;
    img.decoding = "sync";

    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";

    const numBadge = document.createElement("span");
    numBadge.className = "card-num";
    numBadge.textContent = padNum(st.number);

    const catBadge = document.createElement("span");
    catBadge.className = "card-cat";
    catBadge.textContent = categoryLabel(st.category);

    const playHint = document.createElement("span");
    playHint.className = "play-hint";
    playHint.textContent = "HOVER · VIDEO";

    media.append(img, video, numBadge, catBadge, playHint);

    const mp4Path = safeLocalPath(st.media?.mp4);
    const startPreview = () => {
      if (!mp4Path) return;
      if (!video.src) video.src = mp4Path;
      video.play().then(() => {
        card.classList.add("is-playing");
        playHint.textContent = "EN VIVO";
      }).catch(() => {});
    };
    const stopPreview = () => {
      video.pause();
      card.classList.remove("is-playing");
      playHint.textContent = "HOVER · VIDEO";
    };

    card.addEventListener("mouseenter", startPreview);
    card.addEventListener("mouseleave", stopPreview);

    // Cuerpo de la tarjeta
    const body = document.createElement("div");
    body.className = "card-body";

    const h3 = document.createElement("h3");
    h3.textContent = st.name;

    const summary = document.createElement("p");
    summary.className = "card-summary";
    summary.textContent = (st.highlights || []).slice(0, 2).join(" · ");

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "btn btn--primary btn--sm";
    previewBtn.textContent = "Probar demo";
    previewBtn.addEventListener("click", () => openDemoModal(st));

    const promptBtn = document.createElement("button");
    promptBtn.type = "button";
    promptBtn.className = "btn btn--soft btn--sm";
    promptBtn.textContent = "Prompt IA";
    promptBtn.addEventListener("click", async () => {
      const txt = buildStylePrompt(
        st,
        document.getElementById("adapterBrandName")?.value,
        document.getElementById("adapterIndustry")?.value,
        document.getElementById("adapterColor")?.value
      );
      try {
        await navigator.clipboard.writeText(txt);
        showToast(`Prompt del Estilo #${padNum(st.number)} copiado`);
      } catch {
        showToast("Prompt listo en el generador inferior");
      }
    });

    actions.append(previewBtn, promptBtn);
    body.append(h3, summary, actions);
    card.append(media, body);
    grid.appendChild(card);
  });
}

/* ==========================================================================
   3. Dock Elástico de Filtros
   ========================================================================== */
function updateDockIndicator() {
  const dock = document.getElementById("filterDock");
  const indicator = document.getElementById("dockIndicator");
  const activeBtn = dock?.querySelector(".dock-btn.is-active");
  if (!dock || !indicator || !activeBtn) return;
  const dockRect = dock.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  indicator.style.width = `${btnRect.width.toFixed(1)}px`;
  indicator.style.transform = `translateX(${(btnRect.left - dockRect.left - 4).toFixed(1)}px)`;
}

/* ==========================================================================
   4. Generador Interactivo Client Brand Adapter (Fase 4)
   ========================================================================== */
function relativeLuminance(hex) {
  const clean = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((o) => {
    const v = parseInt(clean.slice(o, o + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function updateBrandAdapter() {
  const sel = document.getElementById("adapterStyleSelect");
  const brandInput = document.getElementById("adapterBrandName");
  const indInput = document.getElementById("adapterIndustry");
  const colorInput = document.getElementById("adapterColor");

  const st = state.styles.find((s) => s.id === sel?.value) || state.styles[0];
  if (!st) return;

  const brand = (brandInput?.value || "Mi Marca").trim() || "Mi Marca";
  const industry = (indInput?.value || "Producto digital").trim() || "Producto digital";
  const hex = /^#[0-9A-Fa-f]{6}$/.test(colorInput?.value || "") ? colorInput.value.toUpperCase() : "#2563EB";

  document.getElementById("adapterColorHex").textContent = hex;
  document.getElementById("bpDot").style.background = hex;
  document.getElementById("bpTitle").textContent = brand;
  document.getElementById("bpMeta").textContent = `Base: #${padNum(st.number)} ${st.name} · ${industry}`;
  document.getElementById("brandPreviewCard").style.borderColor = hex;

  const lum = relativeLuminance(hex);
  const contrastWhite = (1.05) / (lum + 0.05);
  const wcagEl = document.getElementById("bpWcag");
  wcagEl.textContent = contrastWhite >= 4.5
    ? `Texto blanco ${contrastWhite.toFixed(1)}:1 (AA)`
    : "Usar tinta oscura en botón";

  const tokensEl = document.getElementById("bpTokens");
  tokensEl.textContent = "";
  [`--client-primary: ${hex}`, `skill: ${(st.skill || "").split("/").pop()}`, "adapter: client-brand-adapter"].forEach((t) => {
    const span = document.createElement("span");
    span.className = "bp-tok";
    span.textContent = t;
    tokensEl.appendChild(span);
  });

  document.getElementById("generatedPrompt").textContent = buildStylePrompt(st, brand, industry, hex);
}

/* ==========================================================================
   5. Inicialización y Controles Globales
   ========================================================================== */
async function init() {
  try {
    const res = await fetch("./catalog.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.styles = Array.isArray(data.styles) ? data.styles : [];
  } catch {
    state.styles = [];
  }

  // Poblar selector del Brand Adapter
  const sel = document.getElementById("adapterStyleSelect");
  if (sel) {
    sel.textContent = "";
    state.styles.forEach((st) => {
      const opt = document.createElement("option");
      opt.value = st.id;
      opt.textContent = `#${padNum(st.number)} · ${st.name} (${categoryLabel(st.category)})`;
      sel.appendChild(opt);
    });
  }

  renderCinemaPills();
  renderGallery();
  updateBrandAdapter();
  requestAnimationFrame(updateDockIndicator);

  // Filtros Dock
  document.querySelectorAll(".dock-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.cat || "all";
      document.querySelectorAll(".dock-btn").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      updateDockIndicator();
      renderGallery();
    });
  });

  window.addEventListener("resize", () => requestAnimationFrame(updateDockIndicator));

  // Buscador
  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.query = e.target.value || "";
    renderGallery();
  });

  // Tabs OS Instalador
  document.querySelectorAll(".os-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const os = btn.dataset.os || "win";
      document.querySelectorAll(".os-btn").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      const code = document.getElementById("heroInstallCmd");
      if (code) code.textContent = INSTALL_CMDS[os] || INSTALL_CMDS.win;
    });
  });

  document.getElementById("heroCopyBtn")?.addEventListener("click", async () => {
    const cmd = document.getElementById("heroInstallCmd")?.textContent || "";
    try {
      await navigator.clipboard.writeText(cmd);
      showToast("Comando de instalación copiado");
    } catch {
      showToast("Listo para copiar");
    }
  });

  // Botón modal desde Hero Cinema
  document.getElementById("heroPreviewModalBtn")?.addEventListener("click", () => {
    const st = state.styles[state.featuredIndex];
    if (st) openDemoModal(st);
  });

  // Controles Modal Demo
  document.getElementById("closeDemoModal")?.addEventListener("click", closeDemoModal);
  document.getElementById("demoModal")?.addEventListener("click", (e) => {
    if (e.target.id === "demoModal") closeDemoModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDemoModal();
  });
  document.querySelectorAll(".vp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isMob = btn.dataset.vp === "mobile";
      document.getElementById("demoStage")?.classList.toggle("is-mobile", isMob);
      document.querySelectorAll(".vp-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  // Controles Brand Adapter
  ["adapterStyleSelect", "adapterBrandName", "adapterIndustry", "adapterColor"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateBrandAdapter);
    document.getElementById(id)?.addEventListener("change", updateBrandAdapter);
  });
  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = document.getElementById("adapterColor");
      if (c && btn.dataset.hex) {
        c.value = btn.dataset.hex;
        updateBrandAdapter();
      }
    });
  });
  document.getElementById("copyPromptBtn")?.addEventListener("click", async () => {
    const txt = document.getElementById("generatedPrompt")?.textContent || "";
    try {
      await navigator.clipboard.writeText(txt);
      showToast("Prompt adaptado al cliente copiado");
    } catch {
      showToast("Prompt generado listo");
    }
  });

  // Toggle Día / Noche atómico (sin manipulación HTML)
  const themeBtn = document.getElementById("themeToggleBtn");
  const themeLbl = document.getElementById("themeLabel");
  const iconMoon = document.getElementById("iconMoon");
  const iconSun = document.getElementById("iconSun");

  themeBtn?.addEventListener("click", () => {
    state.tema = state.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = state.tema;
    const dark = state.tema === "oscuro";
    if (themeLbl) themeLbl.textContent = dark ? "Día" : "Noche";
    if (iconMoon) iconMoon.hidden = dark;
    if (iconSun) iconSun.hidden = !dark;
  });
}

init();
