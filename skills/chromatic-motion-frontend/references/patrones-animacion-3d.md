# Patrones Interactivos y Animaciones 3D Probadas

Código listo para adaptar a HTML/JS puro, React, Next.js o Astro sin dependencias pesadas.

---

## 1. Carrusel Esférico / Orbital 3D Arrastrable con Inercia

- Usa trigonometría real (`sin/cos`) sobre un radio horizontal `rx` y profundidad `z`.
- Siempre aplica `mask-image: linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)` al contenedor `.sphere-scene` para que las tarjetas traseras se desvanezcan suavemente en los bordes en lugar de cortarse en seco.

```js
function updateSphereFrame(cards, viewport, currentAngle, stepAngle) {
  const w = viewport.clientWidth || 600;
  const h = viewport.clientHeight || 500;
  const rx = Math.min(w * 0.28, 205);
  const ry = Math.min(h * 0.14, 72);

  cards.forEach((card, i) => {
    const theta = i * stepAngle + currentAngle;
    const x = Math.sin(theta) * rx;
    const z = Math.cos(theta); // -1 atrás, +1 frente
    const y = Math.sin(theta) * ry * 0.45 - z * 16;
    const scale = 0.66 + (z + 1) * 0.21;
    const opacity = 0.36 + (z + 1) * 0.32;
    const rotateY = Math.sin(theta) * -22;

    card.style.transform =
      `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${(z * 120).toFixed(1)}px) ` +
      `scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`;
    card.style.opacity = opacity.toFixed(3);
    card.style.zIndex = String(Math.round((z + 2) * 20));
    card.style.filter = z < 0 ? `blur(${((0 - z) * 1.4).toFixed(2)}px)` : "none";
    card.classList.toggle("is-front", z > 0.72);
  });
}
```

Para hacer snap por el camino angular más corto al hacer clic en cualquier tarjeta:

```js
function snapAngle(currentAngle, targetIdx, stepAngle) {
  const targetMod = -targetIdx * stepAngle;
  const diff = Math.atan2(Math.sin(targetMod - currentAngle), Math.cos(targetMod - currentAngle));
  return currentAngle + diff;
}
```

---

## 2. Dock de Filtros con Cuerda Elástica SVG (Elastic String)

Una cápsula con `cubic-bezier(0.22, 1.25, 0.36, 1)` desliza entre tabs mientras un `<path>` SVG inferior rebota como una cuerda pulsada en la posición X exacta del tab seleccionado:

```js
function pluckElasticCord(cordPath, midX) {
  const frames = [17, 2, 14, 6, 11, 8, 9];
  frames.forEach((cy, idx) => {
    setTimeout(() => {
      cordPath.setAttribute("d", `M 10 9 Q ${midX.toFixed(0)} ${cy} 410 9`);
    }, idx * 55);
  });
}
```

---

## 3. Láminas Horizontales Expansibles (Desktop → Acordeón Móvil)

Ideal para presentar de 3 a 5 productos, servicios o pilares clave a todo color:

```css
.expanding-blades {
  display: flex;
  gap: 16px;
  height: 460px;
}
.blade {
  flex: 1;
  min-width: 105px;
  border-radius: 30px;
  transition: flex 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
  cursor: pointer;
}
.blade.expanded {
  flex: 3.6;
}
@media (max-width: 820px) {
  .expanding-blades { flex-direction: column; height: auto; }
  .blade { flex: none !important; min-height: 92px; }
  .blade.expanded { min-height: 410px; }
}
```

---

## 4. Botones Magnéticos con Barrido de Luz + Micro-Tilt 3D en Tarjetas

```js
// Botón magnético suave
btn.addEventListener("pointermove", (e) => {
  const r = btn.getBoundingClientRect();
  const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
  const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
  btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
});
btn.addEventListener("pointerleave", () => (btn.style.transform = ""));

// Micro-tilt 3D en tarjetas
card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
});
card.addEventListener("pointerleave", () => (card.style.transform = ""));
```

---

## 5. Póster Geométrico Automático (Cuando falta una captura)

Nunca dejes un espacio vacío ni pongas emojis gigantes: renderiza una lámina translúcida con anillo concéntrico + badge `JetBrains Mono` + título `Bricolage Grotesque` sobre el gradiente vivo del ítem.
