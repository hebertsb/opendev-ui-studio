---
name: kinetic-sport-frontend
description: Diseña y construye sitios deportivos, marcas de calzado/equipamiento, gimnasios high-performance, motorsport y apps de rendimiento atlético con diagonales dinámicas, tipografía condensada de alto impacto, producto fotorrealista con tilt 3D, 4 colorways deportivos en vivo, cinta cinética inclinada y simulador interactivo de ritmo/telemetría. Incluye verificación visual automática PC (1440px) y Móvil (393px).
---

# Kinetic Sport — Estilo #5 de OpenDev UI Studio

Sistema de diseño frontend **deportivo, veloz y de alto impacto visual**, pensado para marcas de equipamiento atlético, calzado técnico, clubes de rendimiento, motorsport y plataformas fitness. Combina **diagonales cinéticas**, **tipografía condensada contundente**, **producto fotorrealista sobre estudio limpio** y **micro-interacciones rápidas (`160ms–260ms`)**.

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| 4 Colorways deportivos (`volt`, `solar`, `hyper`, `crimson`), Diagonales CSS, Producto 3D con Tilt y Simulador de Ritmo/Telemetría | `references/energia-cinetica-y-telemetria.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Definir el Impulso Visual Deportivo
1. **Colorways Deportivos de Alto Contraste (`data-colorway="volt" | "solar" | "hyper" | "crimson"`):** lienzo limpio de estadio/estudio (`#FFFFFF` / `#F3F5F8`) combinado con bloques de asfalto/carbono (`#0B0D12`) y un acento eléctrico de alta energía (`#B9FF1E`, `#FF5A1F`, `#00D4FF` o `#FF2442`).
2. **Producto Protagonista Fotorrealista + Micro-Tilt 3D:** fotografía limpia sobre fondo `#FFFFFF` integrada con `mix-blend-mode: multiply`, respondiendo al puntero con inclinación 3D (`rotateX / rotateY`) y desplazamiento por scroll sobre tipografía condensada monumental (`SPEED LAB`).
3. **Diagonales Dinámicas y Cinta Cinética:** recortes sutiles (`clip-path` / `skewX(-8deg)` controlado) y una cinta de telemetría infinita en ángulo suave (`-1.6deg`) que pausa al pasar el cursor.
4. **Widget Deportivo Real:** calculadora/simulador interactivo de **Ritmo de Carrera, Cadencia y Retorno de Energía** (por distancia 5K / 10K / 21K / 42K y pace min/km) con gráfica de barras de respuesta reactiva en vivo.

### Paso 2: Tipografía Condensada y Reglas Anti-Cliché
- **Display Condensado:** `Barlow Condensed` (weights 700/800/900, itálica opcional para velocidad, `line-height: 0.9`, `text-transform: uppercase`).
- **Cuerpo:** `Plus Jakarta Sans` (weights 400–700).
- **Tiempos, Parciales y Telemetría:** `JetBrains Mono` (`tabular-nums`, weights 600–700).
- **Prohibido:**
  - Emojis como íconos deportivos (usa SVG geométricos de trazo afilado `stroke-width: 2.2`).
  - Logos o nombres de marcas comerciales reales (usa siempre nombres y métricas 100% sintéticas).
  - Botones partidos en 2 líneas (`white-space: nowrap` obligatorio).

### Paso 3: Micro-Interacciones Rápidas y Accesibilidad
- Transiciones rápidas y secas (`180ms–260ms cubic-bezier(0.2, 0.9, 0.3, 1)`), nunca lentas ni blandas.
- Respeta `@media (prefers-reduced-motion: reduce)` desactivando la cinta inclinada, el tilt 3D y el parallax.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Renderiza y verifica con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, confirmando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`. Inspecciona ambas capturas antes de entregar.

### Paso 5: Entrega
Entrega enlaces clicables, capturas verificadas PC/Móvil y video demo en `MP4`/`WebM` + `GIF`.
