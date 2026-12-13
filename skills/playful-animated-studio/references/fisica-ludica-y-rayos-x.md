# Física Lúdica, Modo Rayos-X, Gooey Blob y Cartas Arrastrables

Recetas técnicas nativas (CSS + SVG + JS puro, cero dependencias) para el **Estilo #6: Playful Animated Studio**.

---

## 1. Modo Rayos-X (`X-Ray Blueprint`) con la Tecla `X`

Permite que el visitante presione `X` (o haga clic en el interruptor `Tecla X`) para activar `html.is-xray`:
- Muestra una retícula blueprint de `28px`, convierte la palabra monumental del Hero en contorno (`color: transparent; -webkit-text-stroke: 2px var(--accent)`) y revela etiquetas `[data-xray-tag]` en las esquinas de cada componente.

```js
window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "x" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName || "")) {
    document.documentElement.classList.toggle("is-xray");
  }
});
```

---

## 2. Gooey Blob Líquido con Filtro SVG

```html
<svg class="svg-defs" aria-hidden="true">
  <defs>
    <filter id="gooeyFilter">
      <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
      <feColorMatrix in="blur" mode="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9" result="goo" />
      <feComposite in="SourceGraphic" in2="goo" operator="atop" />
    </filter>
  </defs>
</svg>
```

Aplica `filter: url(#gooeyFilter)` al contenedor de los discos/manchas (`3` núcleos orbitando + `1` núcleo que sigue suavemente al puntero con interpolación `0.11`). Al acercarse, se funden como tinta líquida real.

---

## 3. Cursor Swarm (Enjambre de Cursores Colaborativos)

Pequeños cursores SVG acompañados de una píldora de color (`Diseño`, `Motion`, `Código`, `Color`) que describen trayectorias senoidales suaves y se apartan o orientan cuando entra el puntero real.

---

## 4. Ink Fill Reactivo al Scroll

Un bloque editorial con círculos de tinta que escalan suavemente (`scale(0.15 → 1.45)`) según el progreso de scroll de la sección, iluminando el titular central sin bloquear la lectura.

---

## 5. Mazo de Cartas Arrastrables (`Draggable Card Stack`)

- Las 4 cartas se posicionan en pila absoluta (`z-index`, ligera rotación `-4deg`, `2deg`, `-1deg`, `0deg` y `scale`).
- Al arrastrar la carta superior con `PointerEvent`, sigue `(dx, dy)` con rotación proporcional (`dx * 0.055deg`).
- Si `Math.abs(dx) > 95` al soltar, vuela hacia fuera y se reinserta al fondo del mazo; si no supera el umbral, regresa elásticamente con `cubic-bezier(0.22, 1.35, 0.36, 1)`.
