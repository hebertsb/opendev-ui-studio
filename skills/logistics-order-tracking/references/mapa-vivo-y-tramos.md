# Referencia Técnica — Mapa Cartográfico Canvas e Interpolación Bézier (`Logistics & Order Tracking`)

## 1. Curva Bézier Cuadrática para Ruta y Posición del Vehículo

Para que un vehículo avance suavemente por la ruta al pulsar **`Avanzar tramo`**, interpola `currentT` hacia `targetT` (0.0 -> 0.25 -> 0.52 -> 0.78 -> 1.0) usando una curva Bézier cuadrática `(P0, P1, P2)`:

```js
function quadPoint(p0, p1, p2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function quadAngle(p0, p1, p2, t) {
  const dx = 2 * (1 - t) * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
  const dy = 2 * (1 - t) * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
  return Math.atan2(dy, dx);
}
```

## 2. Regla de Rendimiento y Primer Fotograma en Móvil

- Usa `ResizeObserver` sobre el contenedor del canvas y `IntersectionObserver` para pausar `requestAnimationFrame` fuera de pantalla.
- Mantén `drawnOnce = false` en cada `resize()` y al cambiar de tema (`Día Cartográfico` / `Noche Radar`) o de envío seleccionado, asegurando que el mapa repinte instantáneamente sin esperar scroll.

## 3. Semántica Dual Día / Noche en Canvas

Lee el tema activo (`state.tema === "oscuro"`) directamente al pintar:
- **Día Cartográfico:** fondo `#EDF2F7`, bloques urbanos `#E2E8F0`, vías `#FFFFFF`, ruta proyectada `rgba(15,23,42,0.22)` y tramo completado con `--route`.
- **Noche Radar:** fondo `#0E1729`, bloques urbanos `#16223A`, vías `rgba(148,163,184,0.12)`, ruta proyectada `rgba(148,163,184,0.28)` y tramo completado con brillo neón `--route-2`.
