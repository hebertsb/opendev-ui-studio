# Demo 01 — Chromatic Motion

Vitrina interactiva viva del **Estilo #1: Chromatic Motion** de **OpenDev UI Studio**, construida en HTML, CSS y JavaScript modular puro sin dependencias externas.

## Qué incluye esta demo

- **Selector en vivo de los 6 ambientes globales:** `Aurora Pearl`, `Solar Citrus`, `Ocean Prism`, `Mint Studio`, `Berry Pop` y `Obsidian Neon` con `color-mix()` y persistencia en `localStorage`.
- **Carrusel Esférico 3D arrastrable:** física con inercia, `mask-image` suave en bordes, snap por camino angular más corto y sincronización cromática global con la tarjeta Spotlight.
- **Dock de filtros con cápsula elástica y cuerda SVG vibrante:** cápsula con overshoot y curva Bézier pulsada al cambiar de categoría + tarjetas con micro-tilt 3D.
- **Láminas horizontales expansibles:** 5 firmas cromáticas a todo color en escritorio que colapsan en acordeón vertical en móvil (`≤ 820px`).
- **Laboratorio Canvas 60fps:** Campo Magnético de Flechas, Constelación Orbital con repulsión e Isotipo 3D arrastrable.

## Cómo abrirla localmente

Abre `index.html` con cualquier servidor estático local (por ejemplo `npx serve .` o `python -m http.server 4173`), o ejecuta la verificación visual automática desde `scripts/`:

```powershell
cd ../../scripts
npm install
npm run verify
npm run record
```
