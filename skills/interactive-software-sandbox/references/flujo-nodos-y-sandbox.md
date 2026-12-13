# Referencia Técnica — Flujo de Nodos, Cables SVG y Motor Sandbox (`Interactive Software Sandbox`)

## 1. Cables SVG Bézier Calculados desde el DOM Real (`ResizeObserver`)

En lugar de coordenadas fijas que se rompen en distintos anchos de pantalla, calcula cada cable Bézier leyendo `getBoundingClientRect()` de cada par de nodos consecutivos dentro del contenedor `.flow-board`:

```js
function updateFlowCables(boardEl, svgEl, nodeEls) {
  const host = boardEl.getBoundingClientRect();
  svgEl.setAttribute("viewBox", `0 0 ${host.width} ${host.height}`);
  // Para cada par (node[i] -> node[i+1]):
  // En escritorio (horizontal): sale del borde derecho medio y entra por el borde izquierdo medio.
  // En móvil (vertical): sale del borde inferior medio y entra por el borde superior medio.
}
```

## 2. Animación Física del Paquete sobre el Cable (`getPointAtLength`)

Durante `Ejecutar flujo`, anima un `<circle>` luminoso a lo largo del `<path>` SVG usando `path.getTotalLength()` y `path.getPointAtLength(len * p)` durante ~320ms por tramo (0% CPU cuando no está ejecutando):

```js
function animatePacketAlongPath(pathEl, dotEl, durationMs = 340) {
  return new Promise((resolve) => {
    const totalLen = pathEl.getTotalLength();
    dotEl.style.opacity = "1";
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / durationMs);
      const pt = pathEl.getPointAtLength(totalLen * p);
      dotEl.setAttribute("cx", pt.x.toFixed(1));
      dotEl.setAttribute("cy", pt.y.toFixed(1));
      if (p < 1) requestAnimationFrame(step);
      else {
        dotEl.style.opacity = "0";
        resolve();
      }
    }
    requestAnimationFrame(step);
  });
}
```

## 3. Resaltado de Sintaxis JSON Ligero (Cero Dependencias)

Aplica un formateador seguro con clases `.j-key`, `.j-str`, `.j-num` y `.j-bool` sobre `JSON.stringify(obj, null, 2)` escapado para mantener el sandbox 100% autocontenido y instantáneo.
