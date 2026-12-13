---
name: sales-crm-solar
description: Diseña y construye paneles comerciales, CRM de ventas B2B y tableros de ingresos con estética luminosa cálida solar, anillo animado de cumplimiento de meta, pipeline Kanban interactivo (drag & drop + avance en 1 clic con celebración al ganar trato), embudo visual de conversión, creación de tratos en vivo y 3 paletas cálidas + modo noche. Incluye verificación visual automática en PC (1440px) y Móvil (393px).
---

# Sales CRM Solar — Estilo #8 de OpenDev UI Studio

Sistema de diseño para **CRMs comerciales, gestión de pipelines de ventas y revenue ops**, pensado para salir del gris corporativo frío mediante un **lienzo solar cálido luminoso** (`#FFFBF5`), **KPIs numéricos tabulares**, **embudo visual dinámico** y **micro-recompensas táctiles** al avanzar y cerrar negocios.

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| Paletas solares (`mandarina`, `ambar`, `coral`), Anillo SVG de cuota, Pipeline Kanban interactivo, Embudo dinámico y Celebración Canvas | `references/embudo-solar-y-kanban.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Diseñar el CRM con Flujo de Ventas Vivo
1. **Estética Luminosa Solar (`#FFFBF5`) + 3 Acentos Cálidos (`mandarina`, `ambar`, `coral`) + Modo Noche Cálido (`#110E0C`):** evita fondos grises planos; tiñe suavemente las esquinas con auroras cálidas usando `color-mix(in srgb, ...)`.
2. **Anillo de Meta + Cinta de KPIs Sincronizados:** `Pipeline Activo`, `Cerrado Ganado`, `Tasa de Conversión` y `Ticket Promedio` actualizándose automáticamente en cada acción.
3. **Pipeline Kanban Interactivo (4 Etapas):** `Calificados` → `Propuesta` → `Negociación` → `Cerrado Ganado` con soporte de **arrastre (Drag & Drop)**, botón **Avanzar etapa** en 1 clic y una micro-celebración de partículas Canvas al mover un trato a `Cerrado Ganado`.
4. **Embudo de Conversión + Alta Rápida de Trato:** barras de embudo con tasas de paso reales calculadas desde el pipeline y modal `+ Nuevo trato` que inyecta la tarjeta con animación de entrada.

### Paso 2: Tipografía y Reglas Anti-Cliché
- **Títulos & Números Destacados:** `Bricolage Grotesque` (weights 700/800, tracking `-0.03em`).
- **Cuerpo & Tarjetas:** `Plus Jakarta Sans` (weights 400–700).
- **Montos, Probabilidades y Etapas:** `JetBrains Mono` (`tabular-nums`).
- **Prohibido:** emojis como íconos de etapas o métricas (usa SVGs limpios `stroke-width: 2`), columnas Kanban que desborden horizontalmente en móvil `393px` (en móvil las columnas apilan limpio a 1 columna con `overflowX = 0px`), y marcas reales de CRM/clientes (usa siempre datos sintéticos).

### Paso 3: Rendimiento y Accesibilidad
- Limita el `<canvas>` de partículas de celebración a `DPR ≤ 2`, activa el loop solo mientras hay partículas vivas (0% CPU en reposo) y respeta `@media (prefers-reduced-motion: reduce)`.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Verifica render real con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, confirmando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`.

### Paso 5: Entrega
Entrega enlaces clicables, capturas PC/Móvil y video demo loop (`MP4`/`WebM` + `GIF`) mostrando avance y cierre de trato, actualización del embudo/meta, creación de trato y cambio de paleta/tema.
