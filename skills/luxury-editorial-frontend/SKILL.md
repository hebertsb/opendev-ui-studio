---
name: luxury-editorial-frontend
description: Diseña y construye landings de producto flagship, marcas de lujo, estudios de arquitectura, relojería, moda y lanzamientos estilo Apple/Vanta con minimalismo de alto contraste, tipografía serif escultórica, iluminación spotlight cinematográfica reactiva al cursor, comparador interactivo de acabados Marfil/Obsidiana y verificación visual automática en PC (1440px) y Móvil (393px).
---

# Luxury Editorial — Estilo #3 de OpenDev UI Studio

Sistema de diseño frontend **elegante, silencioso y de alto contraste**, inspirado en lanzamientos cinematográficos de producto (Apple Pro, Vanta, estudios editoriales de arquitectura y alta relojería). Prioriza la **jerarquía tipográfica**, las **líneas arquitectónicas de 1px**, la **iluminación especular controlada** y el espacio respirable.

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| Paletas Marfil/Obsidiana, 4 acabados metálicos, Spotlight especular Canvas, Comparador de cortina y Galería Editorial | `references/estetica-editorial-y-spotlight.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Definir el Lenguaje Editorial y de Luz
1. **Ediciones de Luz (`data-edicion="marfil" | "obsidiana"`):**
   - **Marfil Galería (por defecto):** lienzo cálido mineral `#F5F2EB`, tinta espresso `#141210` y acento metálico sutil con `color-mix()`.
   - **Obsidiana Cinematográfica:** fondo terciopelo `#0A0A0C`, tinta marfil `#F3EFE6` y halo especular suave sobre el producto protagonista.
2. **4 Acabados Metálicos (`data-acabado="champan" | "titanio" | "zafiro" | "esmeralda"`):** cambian en vivo la luz especular del Spotlight, los filetes de acento y el estado activo de los controles.
3. **Piezas interactivas con moderación quirúrgica:**
   - **Escenario Spotlight Cinematográfico:** producto o pieza escultórica en `<canvas>` 2D/3D (o fotografía real de producto con foco radial siguiendo el cursor) con reflejos metálicos, retículas de precisión y movimiento suave.
   - **Comparador Interactivo de Cortina (Luz Día / Estudio Nocturno):** divisor vertical arrastrable que contrasta dos acabados o estados de producto en vivo.
   - **Índice Editorial Interactivo:** lista numerada (`01–04`) con líneas finas de `1px` donde seleccionar cada capítulo actualiza en vivo la lámina visual y telemetría de precisión.
4. **Ancho completo editorial:** `max-width: 1420px` con proporción asimétrica limpia en escritorio y lectura fluida en `393px` móvil.

### Paso 2: Tipografía Escultórica y Reglas Anti-Cliché
- **Display Editorial:** `Cormorant Garamond` (weights 500, 600, 700 + *italic* para palabras clave de impacto, tracking `-0.02em`, line-height `0.98–1.06`).
- **Cuerpo & Controles:** `Plus Jakarta Sans` (weights 400–600).
- **Ediciones, Tolerancias y Metadatos:** `JetBrains Mono` (weights 400–600, tracking `0.08em`, `tabular-nums`).
- **Prohibido:**
  - Gradientes neón saturados o tarjetas sobrecargadas con sombras pesadas.
  - Emojis como íconos (usa siempre filetes geométricos SVG finos de `stroke-width: 1.6`).
  - Botones partidos en 2 líneas (`white-space: nowrap` obligatorio).
  - Animaciones rápidas/rebotantes: usa curvas sedosas `cubic-bezier(0.22, 1, 0.36, 1)` de `450ms–750ms`.

### Paso 3: Rendimiento 60fps y Accesibilidad
- Limitar todos los `<canvas>` a `DPR ≤ 2` y pausar el dibujado cuando están fuera del viewport mediante `IntersectionObserver`.
- Respetar `@media (prefers-reduced-motion: reduce)` y garantizar fallback de visibilidad a `500ms`.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Verifica render real con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, comprobando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`. Inspecciona ambas capturas antes de entregar.

### Paso 5: Entrega
Entrega enlaces clicables, capturas verificadas PC/Móvil y, para el catálogo de OpenDev UI Studio, el video demo loop en `MP4`/`WebM` + `GIF`.
