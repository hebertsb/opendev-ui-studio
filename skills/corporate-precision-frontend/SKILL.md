---
name: corporate-precision-frontend
description: Diseña y construye sitios corporativos, SaaS B2B, consultoras tech y plataformas ejecutivas con sistema Día/Noche armonizado con color-mix(), 5 acentos corporativos, constelación de nodos con repulsión, isotipo 3D arrastrable, marquee infinito pausable, 4 micro-canvases de servicios (pipeline, núcleo orbital, ondas isométricas y radar) y campo magnético de flechas. Incluye verificación visual automática en Escritorio (1440px) y Móvil (393px).
---

# Corporate Precision — Estilo #2 de OpenDev UI Studio

Sistema de diseño frontend **formal, ejecutivo y tecnológicamente sobrio**, pensado para empresas B2B, software corporativo, consultoras, fintech institucional y arquitecturas cloud que necesitan **confianza empresarial con movimiento sutil y preciso** (sin parecer una plantilla oscura genérica ni un sitio recargado).

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| Sistema dual Día/Noche con `color-mix()`, 5 acentos ejecutivos, Constelación, Isotipo 3D, Marquee y 4 Micro-Canvases de servicios | `references/sistema-dia-noche-y-canvas.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Definir la Arquitectura Ejecutiva
1. **Sistema Dual Día/Noche Armonizado:** inicia en **Modo Día luminoso arquitectónico** (`html[data-tema="claro"]`, fondo `#F7F9FC`) con conmutador instantáneo a **Modo Noche ejecutivo** (`html[data-tema="oscuro"]`, fondo `#070B14`) y selector de **5 acentos corporativos** (`esmeralda`, `indigo`, `cian`, `coral`, `lima`) que tiñen mallas de fondo, bordes translúcidos y trazos Canvas mediante `color-mix(in srgb, ...)`.
2. **Piezas interactivas de precisión (cero adornos vacíos):**
   - **Hero con Constelación de Nodos + 3 Elipses Orbitales:** malla limpia con repulsión orgánica al cursor y **Isotipo 3D Arrastrable** con proyección perspectiva e inercia.
   - **Cinta Marquee Infinita Pausable:** certificaciones, alianzas o capacidades clave en doble pista continua que se pausa al pasar el cursor.
   - **4 Micro-Canvases de Servicios (`180–200px`):** reemplaza íconos stock con visualizadores en vivo a 60fps (**Pipeline de Flujo**, **Núcleo Orbital Multi-Satélite**, **Ondas Isométricas** y **Radar con Haz Giratorio**).
   - **Campo Magnético de Flechas Corporativo:** grilla vectorial que responde al puntero (y describe órbita Lissajous en reposo) usando el acento corporativo activo.
3. **Ancho completo real:** `max-width: 1420px` en escritorio, rejillas simétricas (2×2 o 4 columnas sin filas huérfanas) y adaptación limpia a `393px` en móvil.

### Paso 2: Tipografía y Reglas Anti-Cliché Corporativo
- **Display & Títulos:** `Bricolage Grotesque` (weights 700/800, tracking `-0.03em`) o `Plus Jakarta Sans` (700/800).
- **Cuerpo:** `Plus Jakarta Sans` (weights 400–600, lectura cómoda y contraste WCAG AA+).
- **Métricas, SLA y Telemetría:** `JetBrains Mono` (weights 500/700, `font-variant-numeric: tabular-nums`).
- **Prohibido:**
  - Emojis como íconos corporativos (usa SVG geométricos de trazo uniforme `stroke-width: 2`).
  - Botones partidos en dos líneas (`white-space: nowrap` obligatorio).
  - Fondos planos negros sin profundidad ni mallas suaves `color-mix()`.
  - Animaciones bloqueadas en `opacity: 0` (siempre incluir fallback de 500ms).

### Paso 3: Rendimiento 60fps y Accesibilidad
- Limitar todos los `<canvas>` a `Math.min(window.devicePixelRatio || 1, 2)`.
- Respetar `@media (prefers-reduced-motion: reduce)` pausando el marquee y desacelerando las órbitas.
- Limpiar `requestAnimationFrame`, `ResizeObserver` y listeners al desmontar en React, Next.js (`"use client"`), Vue, Angular (`runOutsideAngular`), Astro o Svelte.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Antes de entregar, renderiza y verifica con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, confirmando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`. Inspecciona ambas capturas y corrige cualquier recorte antes de cerrar.

### Paso 5: Entrega
Entrega enlaces clicables al proyecto, capturas verificadas (PC y Móvil) y, si es un showcase del catálogo, el video loop en `MP4`/`WebM` + `GIF`.
