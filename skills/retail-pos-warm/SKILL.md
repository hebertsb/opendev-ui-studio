---
name: retail-pos-warm
description: Diseña dashboards y puntos de venta (POS) táctiles cálidos para panaderías, cafeterías, restaurantes y retail boutique con fotografía real de producto, animación de artículo volando al pedido, descuento de inventario en tiempo real, flujo de cobro con emisión animada de ticket, métricas del turno y 3 paletas artesanales + modo noche.
---

# Estilo #10 — Retail / Bakery / POS (`OpenDev UI Studio`)

Sistema de diseño táctil cálido de alta conversión para **panaderías artesanales, cafeterías de especialidad, pastelerías y comercio retail moderno**. Reemplaza las cajas registradoras grises y rígidas por una superficie luminosa editorial con **fotografía apetitosa real**, micro-animaciones físicas al tocar cada producto, cobro en 2 toques y trazabilidad instantánea de ventas e inventario.

---

## 1. Filosofía Visual y Reglas Obligatorias

1. **Lienzo Cálido Editorial + Modo Noche Café:**
   - **Modo Obrador Día (defecto):** lienzo pergamino crema (`#FBF7F1`), tarjetas blanco cálido (`#FFFFFF`), superficies táctiles arena (`#F4ECE1`), tinta espresso profunda (`#231812`) y bordes sutiles orgánicos.
   - **Modo Café Noche (`data-tema="oscuro"`):** tostado espresso oscuro (`#16110E`) con superficies cacao (`#211915`) y texto crema cálido (`#FBF5EC`) con cambio atómico sin parpadeo.
2. **3 Paletas Artesanales Curadas:**
   - **Terracota Horno (defecto):** `--brand: #C85A32`, `--brand-2: #E68A4C` (calidez de corteza y barro cocido).
   - **Matcha Botánico:** `--brand: #3F7D58`, `--brand-2: #6BA37C` (frescura de té y masa madre).
   - **Espresso Dorado:** `--brand: #8B5A2B`, `--brand-2: #C78C4E` (tueste de café de especialidad).
3. **Fotografía Real de Producto (Cero Emojis, Cero Clichés):**
   - Cada tarjeta de producto muestra fotografía limpia `object-fit: cover` con encuadre coherente (`aspect-ratio: 4/3`), etiqueta de stock viva (`Quedan 6`) y feedback visual inmediato al agotarse o reponerse desde horno.
4. **Ergonomía Táctil Real (Touch-First):**
   - Botones generosos (`min-height: 40px–46px`), cantidades `+ / -` de fácil toque, botones de método de pago (`Tarjeta`, `QR`, `Efectivo`) y cambio rápido en escritorio (`1440px`), tablet y móvil (`393px`) sin `overflowX`.

---

## 2. Arquitectura del Punto de Venta y Turno (5 Bloques Clave)

1. **Topbar de Caja & Turno (`topbar`):**
   - Marca del local + selector de sucursal/caja (`Caja #01 · Salón`, `Barra Express`), selector de 3 paletas artesanales, botón **`+ Hornear lote`** (repone inventario en vivo con notificación) y toggle Día / Noche Café.
2. **Cinta de 4 KPIs del Turno (alineados en 1 línea base):**
   - `VENTAS DEL TURNO` (en USD con variación porcentual), `TICKETS EMITIDOS`, `TICKET PROMEDIO`, `STOCK CRÍTICO` (alerta en vivo cuando algún producto baja de 4 unidades).
3. **Catálogo Visual Filtrable (`pos-catalog`):**
   - Filtros de categoría (`Todos`, `Bollería`, `Masa Madre`, `Café`, `Pastelería`) + cuadrícula de tarjetas fotorrealistas con badge de stock y clic directo que dispara una **partícula/burbuja animada volando hacia la comanda**.
4. **Comanda Activa & Cobro en 2 Toques (`order-panel`):**
   - Lista de ítems con controles `- / +`, selección de servicio (`Para llevar` / `Mesa`), selector de pago (`Tarjeta`, `QR`, `Efectivo`), desglose subtotal + impuesto + total tabular y botón **`Cobrar $XX.XX`** que abre el **Ticket Digital Animado** e incrementa los KPIs y la actividad del turno.
5. **Banda Inferior Operativa (`ops-strip`):**
   - **Ventas por Hora (gráfica SVG animada)** + **Últimos Tickets & Control de Horno** (permite reponer cualquier producto con stock bajo en 1 clic).

---

## 3. Verificación Obligatoria y Referencias

- Consulta `references/pos-tactil-y-animaciones.md` para los tokens artesanales, el efecto de vuelo al carrito (`flyToCart`) y el flujo de emisión de ticket.
- Antes de entregar, verifica visualmente con Playwright en **Escritorio (`1440×900`)** y **Móvil (`393×852`)** comprobando `overflowX = 0px`, `ERRORS: []` y carga completa de las fotografías (`naturalWidth > 0`).
