---
name: interactive-software-sandbox
description: Diseña demos interactivas embebidas de producto SaaS/API y sandboxes de automatización por nodos con cables SVG Bézier animados, paquetes de datos viajando en vivo, motor real de pruebas con escenarios, slider de reglas/umbrales, inspector JSON/Waterfall/cURL y modo dual Estudio Claro / Laboratorio Oscuro.
---

# Estilo #12 — Interactive Software Sandbox (`OpenDev UI Studio`)

Sistema de diseño interactivo para **productos SaaS técnicos, plataformas de automatización, APIs, constructores visuales de flujos y demos interactivas embebidas ("try before you sign up")**. Permite que el visitante **pruebe el software real directamente en la interfaz**: editar parámetros, disparar ejecuciones, observar el recorrido físico de los datos por los nodos y leer respuestas estructuradas en vivo.

---

## 1. Filosofía Visual y Reglas Obligatorias

1. **Dualidad Estudio Claro + Laboratorio Oscuro (Cambio Atómico):**
   - **Modo Estudio Claro (defecto):** lienzo técnico `#F6F7FB` con retícula punteada sutil (`radial-gradient`), tarjetas blancas puras con borde fino (`1px solid rgba(15,23,42,0.09)`), cables SVG limpios y consola de salida oscura de alto contraste.
   - **Modo Laboratorio Oscuro (`data-tema="oscuro"`):** obsidiana de ingeniería `#0B0F1A` con tarjetas `#121829`, brillo sutil en los cables activos y cambio instantáneo sin parpadeo.
2. **3 Paletas de Laboratorio + Semántica de Ejecución Fija:**
   - **Violeta Prisma (defecto):** `--accent: #6D28D9`, `--accent-2: #06B6D4`.
   - **Esmeralda API:** `--accent: #059669`, `--accent-2: #14B8A6`.
   - **Cobalto Dev:** `--accent: #2563EB`, `--accent-2: #6366F1`.
   - **Estados de ejecución fijos:** `200 OK` (`#059669` / `#10B981`), `RUNNING` (`--accent`), `403 BLOQUEADO` (`#E11D48` / `#FB7185`), `OMITIDO` (gris atenuado).
3. **Interactividad Real (Cero Mockups Estáticos):**
   - Los nodos son seleccionables y sus parámetros (como el umbral de riesgo o interruptor de un nodo) alteran de verdad el resultado del flujo al pulsar **`Ejecutar flujo`**.
   - Los cables conectores en `<svg>` animan físicamente el paso del paquete de datos nodo a nodo (`running` -> `ok` o `blocked`).
4. **Cero Clichés y Cero Emojis:**
   - Todos los íconos son `<svg>` vectoriales geométricos.
   - Los 4 KPIs superiores comparten estrictamente la misma línea base (`white-space: nowrap`, números tabulares).

---

## 2. Arquitectura del Sandbox Interactivo (5 Bloques Clave)

1. **Topbar del Workbench (`topbar`):**
   - Marca + selector rápido de **3 escenarios de prueba** (`Pedido Normal`, `Riesgo Alto`, `VIP Express`), selector de 3 paletas de laboratorio, botón principal **`Ejecutar flujo`** y toggle **Estudio / Oscuro**.
2. **Cinta de 4 KPIs de Ejecución (alineados en 1 línea base):**
   - `ESTADO HTTP` (`200 OK` / `403 BLOQUEADO`), `LATENCIA TOTAL`, `NODOS EJECUTADOS`, `TASA DE ÉXITO`.
3. **Lienzo Visual de Nodos + Cables SVG Animados (`flow-stage`):**
   - 4 nodos conectados (`Webhook Pedido` -> `Filtro Antifraude IA` -> `Enriquecer Cliente` -> `Emitir Factura`) con estado en vivo, latencia individual y paquetes luminosos viajando por los cables SVG durante la ejecución.
4. **Inspector de Nodo & Reglas en Vivo (`inspector-panel`):**
   - Permite activar/desactivar el nodo `Filtro Antifraude IA`, mover el **slider de umbral de riesgo (`0.10 – 0.90`)** viendo en tiempo real si el payload actual aprueba o se bloquea, y disparar la prueba con un clic.
5. **Salida Estructurada Multi-Pestaña (`output-panel`):**
   - Pestañas **`JSON`** (resaltado de sintaxis limpio), **`Waterfall`** (barras de latencia por nodo en milisegundos) y **`cURL`** (comando listo para copiar sincronizado con el escenario activo).

---

## 3. Verificación Obligatoria y Referencias

- Consulta `references/flujo-nodos-y-sandbox.md` para el cálculo dinámico de cables SVG entre nodos, la secuencia asíncrona de paquetes y el resaltado de sintaxis JSON sin librerías.
- Verifica siempre con Playwright en **Escritorio (`1440×900`)** y **Móvil (`393×852`)** comprobando `overflowX = 0px`, `ERRORS: []` y responsividad limpia de los nodos en columna vertical en móvil.
