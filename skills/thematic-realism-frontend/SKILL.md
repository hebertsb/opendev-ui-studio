---
name: thematic-realism-frontend
description: Diseña y construye sitios web de estética realista temática (estilo "Websites in 2027") donde el objeto real del negocio/software protagoniza el Hero, se desplaza con el scroll revelando tipografía gigante detrás, se combina con fotografía industrial/editorial de alto contraste, Scroll Text Reveal y una herramienta funcional interactiva real (cotizador, calculadora o simulador) integrada en la página. Incluye verificación visual PC (1440px) y Móvil (393px).
---

# Thematic Realism (Scroll Story 2027) — Estilo #4 de OpenDev UI Studio

Sistema de diseño frontend **realista, temático y funcional**, diseñado para software vertical y empresas reales (logística, transporte, aviación, energía, arquitectura, manufactura, salud o SaaS operativo). En lugar de formas abstractas genéricas, **el universo físico del producto protagoniza la escena** y la propia web demuestra el software con una herramienta interactiva en vivo.

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| Paleta industrial de 6 tonos, Hero Scroll-Driven con objeto realista, Tipografía gigante detrás, Scroll Text Reveal y Cotizador Interactivo | `references/realismo-tematico-y-scroll.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Anclar la Web al Mundo Real del Software
Antes de escribir código, define 4 pilares concretos del rubro:
1. **Objeto Protagónico Realista (Hero):** imagen fotorrealista recortada o en estudio limpio (`#F4F6FA`) del objeto físico del negocio (ej. camión + grúa intermodal para logística, turbina para energía, aeronave para aviación) que **responde físicamente al scroll** desplazándose suavemente sobre el plano horizontal para revelar tipografía monumental detrás (`OUR SERVICES`, `FLEET CONTROL`).
2. **Paleta Industrial Curada (6 tonos):** 1 marino/oscuro profundo para bloques operativos (`#07102E`), 1 tono intermedio (`#0D1D55`), 1 acento eléctrico de acción (`#1652F0`), blanco puro (`#FFFFFF`) y 2 grises técnicos (`#E8ECF0`, `#D6DCE7`).
3. **Narrativa Cinematográfica con Fotografía Real:** secciones full-bleed de alto contraste (ej. toma aérea cenital de buque/puerto/planta) con superposición tipográfica condensada, métricas con `tabular-nums` y **Scroll Text Reveal** (palabras que pasan de opacidad suave a contraste pleno conforme baja el usuario).
4. **Herramienta Funcional Real Embebida:** cada landing de *Thematic Realism* debe incluir al menos **1 widget operativo real del software** (cotizador de flete por ruta/peso/modo, calculadora de ahorro, planificador o simulador con resultado instantáneo) en lugar de un formulario estático aburrido.

### Paso 2: Tipografía Industrial y Anti-Cliché
- **Display Industrial:** `Syne` o `Bricolage Grotesque` / `Space Grotesk` (weights 700/800, tracking `-0.035em`, mayúsculas firmes en titulares clave y gigante detrás del objeto del Hero).
- **Cuerpo Operativo:** `Plus Jakarta Sans` (weights 400–600).
- **Datos, Rutas, Precios y KPIs:** `JetBrains Mono` (`tabular-nums`, weights 500–700).
- **Prohibido:**
  - Ilustraciones vectoriales genéricas de "personas flotando con laptops" o emojis como íconos.
  - Botones partidos en 2 líneas (`white-space: nowrap` obligatorio).
  - Animaciones de scroll que oculten contenido de forma permanente (fallback seguro y soporte `prefers-reduced-motion`).

### Paso 3: Scroll Coreografiado Fluido (60fps)
- Calcula el progreso normalizado de scroll (`0 → 1`) con `requestAnimationFrame` + `passive: true` en el listener de `scroll`, aplicando únicamente `transform: translate3d(...)` y `opacity` (cero reflows por frame).
- Combina *Hero Object Glide* (`translate3d(progress * 26%, 0, 0)`) + *Backdrop Giant Type* + *Scroll Text Reveal* palabra por palabra.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Renderiza y verifica con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, confirmando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`. Inspecciona ambas capturas antes de entregar.

### Paso 5: Entrega
Entrega enlaces clicables, capturas PC/Móvil y, en el catálogo de OpenDev UI Studio, el video demo en `MP4`/`WebM` + `GIF` mostrando el desplazamiento realista al scroll y el cotizador en vivo.
