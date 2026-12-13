---
name: fintech-cashflow-dashboard
description: Diseña y construye dashboards financieros, bancarios, tesorería corporativa y control de gastos con contador mecánico rodante (Odometer), tarjeta virtual 3D con micro-tilt y efecto real de congelado (Freeze Card), transferencias rápidas con actualización en vivo del saldo e historial, cola de aprobaciones, gráficos de flujo de caja y sistema dual Día/Noche. Incluye verificación visual automática en PC (1440px) y Móvil (393px).
---

# Fintech & Cash Flow Dashboard — Estilo #7 de OpenDev UI Studio

Sistema de diseño para **dashboards financieros y sistemas de tesorería modernos**, enfocado en **claridad numérica absoluta**, **micro-interacciones táctiles de alto nivel** (contador mecánico rodante, congelado visual de tarjeta, aprobaciones en 1 clic, historial animado) y **modo dual Día/Noche instantáneo**.

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| Contador Odometer rodante dígito a dígito, Tarjeta 3D con Freeze Card, Flujo de caja animado y Cola de aprobaciones | `references/patrones-fintech-y-odometer.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Diseñar el Panel con Estado Real (No Mockup Estático)
1. **Modo Dual Día/Noche (`html[data-tema="claro" | "oscuro"]`):** día nítido (`#F4F6FA` + superficies `#FFFFFF`) y noche fintech profunda (`#090C14` + superficies `#111624`) con acentos configurables (`Cobalto`, `Ámbar`, `Esmeralda`, `Obsidiana`).
2. **Contador Mecánico Rodante (Odometer):** el saldo principal usa rodillos verticales `0–9` por dígito con `tabular-nums` y desfase escalonado (`transition-delay`) para que cada transferencia, ingreso o aprobación haga rodar los números físicamente.
3. **Tarjeta Virtual 3D + Efecto `Congelar Tarjeta`:** vista previa realista de tarjeta corporativa con micro-tilt 3D, selector de acabado, slider de límite mensual en vivo y botón **Congelar** que despliega un velo escarchado (`backdrop-filter: blur`) + candado animado sobre la tarjeta.
4. **Flujos Operativos Conectados:** enviar dinero o aprobar una solicitud de equipo actualiza simultáneamente el saldo Odometer, las barras de flujo de caja y añade una fila animada al historial de transacciones filtrable.

### Paso 2: Tipografía Numérica y Reglas Anti-Cliché
- **Títulos & UI:** `Plus Jakarta Sans` (weights 500–800) + `Bricolage Grotesque` para encabezados clave.
- **Montos, Fechas, Tarjetas y KPIs:** `JetBrains Mono` con `font-variant-numeric: tabular-nums` obligatorio para evitar saltos horizontales al animar cifras.
- **Prohibido:**
  - Emojis como íconos del menú lateral o de categorías (usa SVGs geométricos uniformes de `stroke-width: 2`).
  - Tablas o barras laterales que provoquen scroll horizontal en `393px` móvil (en móvil el sidebar colapsa a una barra de navegación superior compacta y las grillas pasan a 1 columna).
  - Nombres de bancos, tarjetas o dashboards reales (usa siempre datos 100% sintéticos).

### Paso 3: Rendimiento y Accesibilidad
- Usa exclusivamente `transform` y `opacity` en los rodillos del Odometer y las transiciones de vista.
- Respeta `@media (prefers-reduced-motion: reduce)` aplicando cambios instantáneos sin desplazamiento vertical.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Renderiza y verifica con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, confirmando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`. Inspecciona ambas capturas antes de entregar.

### Paso 5: Entrega
Entrega enlaces clicables, capturas PC/Móvil y video demo loop (`MP4`/`WebM` + `GIF`) probando envío de dinero, Odometer rodante, congelado de tarjeta, aprobaciones y cambio Día/Noche.
