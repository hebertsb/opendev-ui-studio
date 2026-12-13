# Referencia Técnica — Mapa GPS Urbano Calle por Calle y Ruta Más Rápida (`Logistics & Order Tracking`)

## 1. Red Vial Compartida + Polilínea GPS (Nunca Arcos Aéreos)

Para que la interfaz luzca como un **GPS urbano real** (estilo Google Maps / Uber Fleet) y nunca como una curva flotando sobre bloques:

1. Define una red vial compartida (`ROAD_X`, `ROAD_Y` + `ROUNDABOUT`) con avenidas principales (doble trazo: borde exterior + asfalto interior), calles secundarias, parques urbanos y etiquetas de avenidas.
2. Construye cada ruta como una **polilínea ortogonal de vértices exactamente sobre las intersecciones de la red vial** (`path` estándar + `fastPath` más rápida evitando congestión).
3. Dibuja:
   - Ruta alterna más rápida en trazo punteado verde con globo flotante (`-7 min · Rápida`).
   - Ruta activa con casing exterior, tramo pendiente, segmento ámbar si hay tráfico y tramo recorrido sólido.
   - **Flecha direccional GPS orientada al rumbo de la calle** (`Math.atan2(b.y - a.y, b.x - a.x)`) con cono radial por delante.

## 2. Muestreo de Polilínea por Distancia Real (`samplePolyline`)

```js
function samplePolyline(pts, t) {
  const segLens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLens.push(l);
    total += l;
  }
  const target = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    const l = segLens[i];
    if (acc + l >= target || i === segLens.length - 1) {
      const localT = l > 0 ? Math.max(0, Math.min(1, (target - acc) / l)) : 0;
      const a = pts[i], b = pts[i + 1];
      return {
        x: a.x + (b.x - a.x) * localT,
        y: a.y + (b.y - a.y) * localT,
        angle: Math.atan2(b.y - a.y, b.x - a.x),
        segIdx: i,
      };
    }
    acc += l;
  }
}
```
