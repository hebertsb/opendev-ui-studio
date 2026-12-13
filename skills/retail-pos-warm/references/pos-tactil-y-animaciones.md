# Referencia Técnica — POS Táctil, Vuelo al Carrito y Emisión de Ticket (`Retail / Bakery / POS`)

## 1. Tokens Artesanales (Día Obrador + Noche Café)

```css
:root {
  --brand: #c85a32;
  --brand-2: #e68a4c;
  --brand-soft: rgba(200, 90, 50, 0.12);

  --canvas: #fbf7f1;
  --surface: #ffffff;
  --surface-soft: #f4ece1;
  --ink: #231812;
  --ink-soft: #756256;
  --line: rgba(35, 24, 18, 0.09);
  --line-strong: rgba(35, 24, 18, 0.18);
  --ok: #2e7d52;
  --ok-soft: rgba(46, 125, 82, 0.13);
  --warn: #c7771a;
  --warn-soft: rgba(199, 119, 26, 0.14);
}

html[data-tema="oscuro"] {
  --canvas: #16110e;
  --surface: #211915;
  --surface-soft: #2c221c;
  --ink: #fbf5ec;
  --ink-soft: #bca99c;
  --line: rgba(251, 245, 236, 0.11);
  --line-strong: rgba(251, 245, 236, 0.22);
}
```

## 2. Animación Física `flyToCart` (0% CPU en Reposo)

Cuando el cajero toca un producto, se crea una cápsula efímera con `position: fixed` que interpola su posición desde la tarjeta hasta el encabezado del carrito usando `Web Animations API` (`Element.animate`) y se elimina al terminar (`onfinish`), sin bucles continuos:

```js
function animateFlyToCart(sourceEl, targetEl, label) {
  if (reducedMotion || !sourceEl || !targetEl) return;
  const s = sourceEl.getBoundingClientRect();
  const t = targetEl.getBoundingClientRect();
  const chip = document.createElement("div");
  chip.className = "fly-chip";
  chip.textContent = `+1 ${label}`;
  chip.style.left = `${s.left + s.width * 0.5}px`;
  chip.style.top = `${s.top + s.height * 0.35}px`;
  document.body.appendChild(chip);

  const dx = t.left + t.width * 0.5 - (s.left + s.width * 0.5);
  const dy = t.top + 18 - (s.top + s.height * 0.35);

  const anim = chip.animate(
    [
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 - 38}px)) scale(1.06)`, opacity: 0.95, offset: 0.5 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.7)`, opacity: 0.1 },
    ],
    { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );
  anim.onfinish = () => chip.remove();
}
```

## 3. Reglas de Cobro e Inventario en Vivo

- Al sumar un producto a la comanda, validar `stockDisponible > 0` y actualizar visualmente la disponibilidad restante.
- Al confirmar **Cobrar**, descontar el stock definitivo, sumar la venta al total del turno y a la franja horaria actual, inyectar el nuevo recibo en **Últimos Tickets** y desplegar el **Comprobante Digital Animado** con efecto de impresión suave (`slideDown`).
