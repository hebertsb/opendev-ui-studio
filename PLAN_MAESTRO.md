# Plan Maestro — OpenDev UI Studio (Open Source Multi-Agente & Multi-Estilo)

Suite Open Source insignia de **OpenDev.lab** (`opendev-ui-studio`) que agrupa **12 estilos maestros** (6 webs/landings + 6 dashboards + adaptador de marca de cliente), empezando por **Estilo #1: Chromatic Motion Studio**, para que cualquier desarrollador con IA genere interfaces con movimiento real, cero clichés de IA y **demos interactivas en video** de cada estilo.

---

## Arquitectura Multi-Agente y Multi-Framework

- **Agentes soportados (instalación en 1 comando):**
  - **Antigravity:** `plugin.json` + `skills/` + `rules/AGENTS.md`
  - **Claude Code:** `.claude-plugin/` / `~/.claude/skills/` + `CLAUDE.md`
  - **OpenAI Codex CLI:** `~/.codex/skills/` + `AGENTS.md`
  - **Cursor / Windsurf:** `.cursor/rules/*.mdc` + `.windsurfrules`
- **Frameworks soportados (adaptación agnóstica por tokens + lógica pura):**
  - React / Next.js / Vite, Vue / Nuxt, Angular, Astro, Svelte, Tailwind CSS y HTML/CSS/JS vanilla.

---

## Fases de Construcción

### Fase 1 — Lanzamiento Base: Estilo #1 `Chromatic Motion` + Video Demos Reales (MVP Publicable)
1. Empaquetar la skill `chromatic-motion-frontend` (paletas vivas, Esfera 3D arrastrable, Láminas expansibles, Dock con cuerda elástica, Botones magnéticos, Tilt 3D, Campo de flechas, Constelación de nodos, Isotipo 3D, Sistema Día/Noche `color-mix`).
2. Construir **1 página demo interactiva viva** del Estilo #1 en `demos/01-chromatic-motion/`.
3. Grabar con Playwright (60fps, cursor real simulado interactuando con la Esfera 3D, el Dock elástico, el cambio de tema y las Láminas) un **clip demo en MP4/WebM (6–10s en loop)** + versión GIF/MP4 para el `README.md` de GitHub.
4. Crear script instalador universal (`install.ps1` para Windows y `install.sh` para Mac/Linux) que detecta e instala el plugin automáticamente en **Antigravity, Claude Code, Codex y Cursor**.
5. Publicar v1.0.0 en GitHub y agregarlo a **OpenDev.lab** vía MCP.

### Fase 2 — 5 Estilos Adicionales de Webs & Landings (con Demo Viva + Video Loop c/u)
- **Estilo #2 — Corporate Precision:** formal, ejecutivo, Día/Noche armonizado, constelación de nodos, campo magnético de flechas, marquee pausable y confianza empresarial.
- **Estilo #3 — Luxury Editorial:** elegante, minimalismo de alto contraste, spotlight cinematográfico de producto (estilo Apple / Vanta).
- **Estilo #4 — Thematic Realism (2027):** realista y ligado a la función del software, objeto físico protagonista animado al scroll, tipografía monumental de fondo, Scroll Text Reveal y herramienta funcional real embebida.
- **Estilo #5 — Kinetic Sport:** deportivo, alta energía, diagonales dinámicas, tipografía condensada, contrastes fuertes y micro-interacciones rápidas.
- **Estilo #6 — Playful Animated Studio:** creativo, Modo Rayos-X (tecla `X`), Gooey Blob líquido SVG, Cursor Swarm, Pinned Scroll y Cartas Arrastrables con física elástica.

### Fase 3 — 6 Arquetipos de Dashboards & Sistemas
- **Estilo #7 — Fintech & Cash Flow:** contador mecánico Odometer/Split-Flap, tarjeta virtual 3D con Freeze en vivo, aprobaciones, flujo de caja y tablas limpias.
- **Estilo #8 — Sales CRM Solar:** panel luminoso comercial, embudo de ventas y tarjetas KPI.
- **Estilo #9 — AI & DevOps Command:** monitoreo de agentes, pipelines, radar en vivo y logs.
- **Estilo #10 — Retail / Bakery / POS:** ventas diarias, inventario, tickets y diseño cálido táctil.
- **Estilo #11 — Logistics & Order Tracking:** seguimiento en vivo, estados paso a paso y vista móvil/tablet.
- **Estilo #12 — Interactive Software Sandbox:** demo funcional embebida de producto con simulador en tiempo real.

### Fase 4 — Modo Adaptativo al Cliente (`client-brand-adapter`)
- Skill/protocolo que recibe el **rubro, logo, colores o referencias de un cliente** y adapta cualquiera de los 10 estilos a la identidad exacta del cliente (generando paleta armónica, tipografía, componentes, animaciones y verificación visual PC + Móvil automática).

### Fase 5 — Galería Web Interactiva con Video-Demos (Vitrina OpenDev.lab)
- Web showcase interactiva (desplegable en Cloudflare Workers/Pages) donde cada uno de los 10 estilos se reproduce automáticamente como **video demo interactivo en loop** al pasar el cursor + botón *"Probar demo en vivo"* + *"Instalar este estilo"*.
- Serie viral de **10 videos cortos** (1 por estilo) en TikTok / Reels / Shorts apuntando a **OpenDev.lab**.
