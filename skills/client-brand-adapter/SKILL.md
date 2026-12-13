---
name: client-brand-adapter
description: Adaptador maestro de identidad de marca de OpenDev UI Studio. Recibe el rubro, logo, paleta de colores, tono o referencias de un cliente real y adapta cualquiera de los 12 estilos (6 Webs & Landings + 6 Dashboards) a la identidad exacta del cliente garantizando contraste WCAG AA, tipografía coherente, piezas interactivas vivas y verificación visual PC + Móvil.
---

# Adaptador de Marca de Cliente — `client-brand-adapter` (`OpenDev UI Studio v2.0.0`)

Usa esta skill siempre que el usuario quiera **aplicar uno de los 12 estilos de OpenDev UI Studio a un cliente, empresa, startup o producto real** (dando un logo, color principal, rubro, sitio de referencia o brief comercial).

---

## 1. Protocolo de Adaptación en 5 Pasos

### Paso 1 — Diagnóstico y Selección del Estilo Base (Matriz 12 Estilos)
Si el usuario no especificó un número de estilo, selecciona el arquetipo ideal según el rubro y objetivo:

| Rubro / Objetivo del Cliente | Estilo Base Recomendado | Skill a combinar |
| :--- | :--- | :--- |
| Agencia digital, portafolio creativo, estudio tech, hub de productos | **#01 Chromatic Motion** | `chromatic-motion-frontend` |
| Consultora B2B, software enterprise, legal/finanzas corporativas | **#02 Corporate Precision** | `corporate-precision-frontend` |
| Arquitectura, joyería, hotelería boutique, diseño industrial, lujo | **#03 Luxury Editorial** | `luxury-editorial-frontend` |
| Logística pesada, energía, aviación, construcción, hardware físico | **#04 Thematic Realism (2027)** | `thematic-realism-frontend` |
| Deporte, fitness, indumentaria atlética, bebidas energéticas, eSports | **#05 Kinetic Sport** | `kinetic-sport-frontend` |
| Estudio de animación, branding lúdico, app creativa, comunidad Gen-Z | **#06 Playful Animated Studio** | `playful-animated-studio` |
| Fintech, banca digital, tesorería, pagos, contabilidad SaaS | **#07 Fintech & Cash Flow** | `fintech-cashflow-dashboard` |
| CRM comercial, ventas B2B, inmobiliaria, funnel de conversión | **#08 Sales CRM Solar** | `sales-crm-solar` |
| Plataforma IA, MLOps, observabilidad, SRE, ciberseguridad, DevOps | **#09 AI & DevOps Command** | `ai-devops-command` |
| Panadería, cafetería, restaurante, pastelería, retail boutique POS | **#10 Retail / Bakery / POS** | `retail-pos-warm` |
| Mensajería última milla, entregas, flotas GPS, e-commerce tracking | **#11 Logistics & Order Tracking** | `logistics-order-tracking` |
| API, automatización no-code, SaaS técnico con demo embebida | **#12 Interactive Software Sandbox** | `interactive-software-sandbox` |

### Paso 2 — Derivación Cromática Segura (WCAG AA + `color-mix()`)
A partir del color primario de marca del cliente (`--brand-primary`, ej. `#1A56DB`):
1. **Genera el par cromático:** crea un acento secundario análogo o complementario limpio (`--brand-secondary`) y una versión suave (`--brand-soft: color-mix(in srgb, var(--brand-primary) 12%, transparent)`).
2. **Garantiza contraste real:**
   - Texto principal sobre lienzo: relación mínima **7:1** (`#0F172A` o tinta cálida `#1C1612` en Día; `#F1F5F9` o `#FAF5EF` en Noche).
   - Botones primarios con texto blanco (`#FFFFFF`): si el color del cliente es demasiado claro (amarillo, lima, cian pastel), usa tinta oscura (`#0F172A`) sobre el botón o oscurece `--brand-primary` un 18% en `color-mix(in srgb, var(--brand-primary) 82%, #000)`.
3. **No rompas la semántica de dashboards:** los estados `OK` (esmeralda), `WARN` (ámbar) y `CRIT` (carmesí) permanecen intactos aunque la marca del cliente sea roja o verde (ajusta el saturado/tono del botón de marca para no confundirlo con alertas críticas).
4. **Cambio de tema atómico:** evita `transition: background-color` / `transition: color` en `body` para evitar parpadeos de texto claro sobre fondo claro al cambiar Día/Noche.

### Paso 3 — Reemplazo Total de Contenido y Datos (Cero Restos de Demo)
- Sustituye el 100% de marcas sintéticas de demostración (`Solaris CRM`, `Kestrel Ops`, `Masa Brava`, `Ruta Viva`, `Forma Flow`, etc.) por el nombre real, logotipo SVG/PNG, dominio, moneda, idioma y métricas del cliente.
- Conserva intacta la **arquitectura visual y las 1–2 piezas interactivas estrella** del estilo elegido (ej. mapa GPS calle por calle, flujo por nodos SVG, Odometer, Esfera 3D, Radar Canvas, `flyToCart`).

### Paso 4 — Adaptación Limpia al Framework del Cliente
- Aplica los patrones de ciclo de vida de `skills/chromatic-motion-frontend/references/adaptacion-frameworks.md`:
  - **React / Next.js:** `'use client'` en piezas Canvas/DOM interactivas + `useEffect` limpiando `cancelAnimationFrame` y `ResizeObserver`.
  - **Vue / Nuxt:** `onMounted` + `onBeforeUnmount`.
  - **Angular:** `NgZone.runOutsideAngular` para loops Canvas a 60fps.
  - **Astro / Svelte / Tailwind / HTML Vanilla:** islas hidratadas o CSS custom properties en `:root`.

### Paso 5 — Auditoría Visual y de Seguridad Antes de Entregar
1. **Seguridad Frontend:**
   - Escapa cualquier entrada del usuario antes de insertarla en el DOM (usa `textContent` en lugar de `innerHTML` para campos editables o parámetros URL).
   - Cero scripts externos no confiables, cero claves/tokens reales expuestos en frontend.
2. **Verificación Visual Obligatoria:**
   - Captura **Escritorio (`1440×900`)** y **Móvil (`393×852`)** con Playwright.
   - Comprueba `overflowX = 0px`, `pageerror = []`, `naturalWidth > 0` en todas las imágenes, KPIs en la misma línea base y botones en 1 sola línea (`white-space: nowrap`).

---

## 2. Referencia Complementaria
Consulta `references/matriz-adaptacion-y-contraste.md` para recetas de mapeo de tokens CSS, parejas tipográficas por personalidad de marca y checklist de entrega a cliente.
