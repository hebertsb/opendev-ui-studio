# Energía Cinética, 4 Colorways y Simulador de Telemetría Atlética

Tokens y mecánicas interactivas para el **Estilo #5: Kinetic Sport** (cero dependencias externas, 60fps).

---

## 1. Los 4 Colorways Deportivos

Aplica `html[data-colorway="volt" | "solar" | "hyper" | "crimson"]`:

| Colorway | Acento (`--kinetic`) | Texto sobre acento (`--on-kinetic`) | Carbón (`--carbon`) | Sensación |
| :--- | :--- | :--- | :--- | :--- |
| `volt` | `#B9FF1E` | `#0A0D12` | `#0B0E14` | Running / Maratón / Track Tech |
| `solar` | `#FF5A1F` | `#FFFFFF` | `#100C0B` | Trail / Motorsport / Cross-Training |
| `hyper` | `#00D4FF` | `#06131A` | `#081119` | Ciclismo Aero / Natación / Esports |
| `crimson` | `#FF2442` | `#FFFFFF` | `#120A0D` | Combate / Performance Club / Track |

---

## 2. Producto Fotorrealista con Tilt 3D + Integración Limpia

```css
.product-stage {
  background: #ffffff;
}
.product-float {
  mix-blend-mode: multiply;
  transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.3, 1);
  will-change: transform;
}
```

Al mover el puntero sobre `.product-stage`, rota el objeto con `perspective(950px) rotateX(...) rotateY(...) translateZ(12px)` y desplaza ligeramente la tipografía condensada de fondo en sentido contrario para crear profundidad real sin WebGL.

---

## 3. Cinta Cinética Diagonal (Sin Overflow Horizontal)

Envuelve la cinta inclinada (`transform: rotate(-1.4deg)`) dentro de un contenedor padre con `overflow: hidden` para garantizar `overflowX = 0px` tanto en `1440px` como en `393px`.

---

## 4. Simulador de Ritmo, Zancada y Retorno de Energía

Calcula en tiempo real:
- **Tiempo proyectado** según distancia (`5K`, `10K`, `21K`, `42K`) y ritmo seleccionado (`3:00` a `6:00 min/km`).
- **Cadencia estimada** (`172–194 spm`), **retorno elástico de placa** (`86%–94%`) y **ganancia estimada de tiempo** visualizada en barras dinámicas.
