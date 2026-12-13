---
name: logistics-order-tracking
description: Diseña dashboards y pantallas de seguimiento logístico de última milla en tiempo real con mapa cartográfico Canvas animado, vehículo desplazándose sobre curva Bézier, stepper interactivo de 5 tramos, selector de envíos activos, telemetría de cadena de frío/ETA, modo Día Cartográfico / Noche Radar y comprobante de entrega digital.
---

# Estilo #11 — Logistics & Order Tracking (`OpenDev UI Studio`)

Sistema de diseño geoespacial y operativo para **plataformas de última milla, mensajería inteligente, entregas e-commerce y control de flotas urbanas**. Une claridad cartográfica diurna con un modo **Noche Radar** de alto contraste, mapas Canvas ligeros sin dependencias pesadas y seguimiento paso a paso comprensible tanto para operadores de despacho como para clientes finales.

---

## 1. Filosofía Visual y Reglas Obligatorias

1. **Dualidad Cartográfica Real (Día Cartográfico + Noche Radar):**
   - **Día Cartográfico (defecto):** lienzo papel técnico `#F4F7FA`, tarjetas blancas puras `#FFFFFF`, rutas y corredores viales suaves en Canvas, tinta pizarra `#0F172A` y acentos claros.
   - **Noche Radar (`data-tema="oscuro"`):** azul navegación profundo `#0B1220` con tarjetas `#121C30`, cuadrícula nocturna sutil y trazos luminosos en el mapa Canvas. Cambio atómico sin parpadeo.
2. **3 Paletas Logísticas + Semántica de Entrega:**
   - **Cobalto Ruta (defecto):** `--route: #1D4ED8`, `--route-2: #0EA5E9`.
   - **Esmeralda Express:** `--route: #047857`, `--route-2: #10B981`.
   - **Ámbar Carga:** `--route: #D97706`, `--route-2: #F59E0B`.
   - **Semántica fija:** En ruta (`--route`), Entregado (`#059669` / `#10B981`), Demora/Atención (`#D97706` / `#F59E0B`).
3. **Mapa Vivo en Canvas (`IntersectionObserver` + `ResizeObserver` + `DPR ≤ 2`):**
   - Dibuja corredores urbanos, hubs etiquetados, ruta Bézier proyectada (trazo completo punteado + tramo recorrido sólido iluminado) y un **marcador de vehículo interpolado suavemente (`lerp`)** que avanza físicamente al cambiar de tramo.
   - **Regla de primer fotograma:** garantizar `drawnOnce` + `ResizeObserver` para que nunca quede vacío en móvil bajo el primer pliegue.
4. **Cero Clichés y Cero Emojis:**
   - Todos los íconos son `<svg>` vectoriales limpios.
   - Los 4 KPIs superiores comparten la misma línea base (`white-space: nowrap`, números tabulares).

---

## 2. Arquitectura de Seguimiento y Despacho (5 Bloques Clave)

1. **Topbar Operativa (`topbar`):**
   - Marca + conmutador **`Vista Despacho` / `Vista Cliente`**, selector de 3 paletas logísticas, botón **`Avanzar tramo`** (mueve el envío activo al siguiente hito) y toggle **Día / Noche Radar**.
2. **Cinta de 4 KPIs de Flota (alineados en 1 línea base):**
   - `ENVÍOS EN RUTA`, `A TIEMPO (SLA)`, `ETA PROMEDIO`, `ENTREGADOS HOY`.
3. **Mapa Cartográfico Vivo (`#routeMapCanvas`) + Tarjeta Flotante de Unidad:**
   - Muestra las 4 rutas activas, enfoca la seleccionada, anima el desplazamiento físico del vehículo entre checkpoints y despliega velocidad, temperatura/cadena de frío y unidad eléctrica asignada.
4. **Stepper de 5 Etapas + Selector de Envíos Activos:**
   - Lista clicable de 4 guías sintéticas (`#RV-4091`, `#RV-4092`, `#RV-4093`, `#RV-4094`) sincronizada con la barra de progreso paso a paso (`Recibido` -> `Hub` -> `En Ruta` -> `Última Milla` -> `Entregado`) y el botón **`Avanzar tramo`**.
5. **Bitácora de Hitos & Ficha de Unidad / Comprobante Digital:**
   - Línea de tiempo cronológica con sellos de hora + tarjeta visual de la unidad eléctrica de reparto y comprobante de entrega firmado al alcanzar el 100%.

---

## 3. Verificación Obligatoria y Referencias

- Consulta `references/mapa-vivo-y-tramos.md` para la interpolación Bézier del vehículo sobre el mapa Canvas y la sincronización con el stepper.
- Verifica siempre con Playwright en **Escritorio (`1440×900`)** y **Móvil (`393×852`)** comprobando `overflowX = 0px`, `ERRORS: []` y mapa Canvas visible en ambos viewports.
