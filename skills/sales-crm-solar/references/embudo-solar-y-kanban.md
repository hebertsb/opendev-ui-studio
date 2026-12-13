# Embudo Solar, Anillo de Meta y Pipeline Kanban Interactivo

Patrones nativos (HTML + CSS + JS puro, 0 dependencias) para el **Estilo #8: Sales CRM Solar**.

---

## 1. Paletas Solares + Modo Noche Cálido

| Paleta (`data-solar`) | Primario (`--solar`) | Secundario (`--solar-2`) | Sensación |
| :--- | :--- | :--- | :--- |
| `mandarina` | `#EA580C` | `#F59E0B` | Energía comercial cálida (por defecto) |
| `ambar` | `#D97706` | `#EAB308` | Oro editorial, alta dirección comercial |
| `coral` | `#E11D48` | `#FB923C` | Ventas digitales rápidas, crecimiento SaaS |

---

## 2. Anillo SVG de Cumplimiento de Meta (`Quota Ring`)

Usa un círculo SVG con circunferencia `C = 2 * Math.PI * r` (para `r = 46`, `C ≈ 289`) y anima `stroke-dashoffset = C * (1 - pct)` con `transition: stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)`.

---

## 3. Pipeline Kanban Interactivo + Celebración Ligera (0% CPU en Reposo)

- Cada tarjeta expone `draggable="true"` y un botón accesible `Avanzar →` para funcionar igual de bien en escritorio, teclado y móvil táctil.
- Al llegar a la etapa `won` (`Cerrado Ganado`), dispara `spawnWinBurst(x, y)` sobre un `<canvas>` fijo (`pointer-events: none`) que anima ~32 partículas doradas/corales durante ~900ms y detiene `requestAnimationFrame` automáticamente al terminar.

---

## 4. Embudo Visual Calculado Desde el Estado Real

Cada nivel del embudo (`Calificados`, `Propuesta`, `Negociación`, `Cerrado Ganado`) calcula su conteo, valor acumulado y ancho proporcional directamente desde el array de tratos del Kanban, de modo que cada movimiento actualiza el embudo y los KPIs al instante.
