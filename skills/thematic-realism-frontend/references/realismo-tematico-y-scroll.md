# Realismo Temático, Scroll Story y Widget Funcional (Websites 2027)

Patrones técnicos para el **Estilo #4: Thematic Realism** (cero dependencias externas, 60fps en scroll y móvil `393px`).

---

## 1. Paletas Temáticas de 6 Tonos

Cada rubro se configura mediante 6 variables semánticas (`--deep`, `--mid`, `--electric`, `--paper`, `--mist`, `--steel`):

| Rubro / Preset | `--deep` | `--mid` | `--electric` | `--paper` | `--mist` | `--steel` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `maritime` (Logística & Carga) | `#07102E` | `#0D1D55` | `#1652F0` | `#FFFFFF` | `#F4F6FA` | `#D6DCE7` |
| `aviation` (Aviación & Flota) | `#0C141F` | `#18283E` | `#D97706` | `#FFFFFF` | `#F5F6F8` | `#D5DCE4` |
| `energy` (Energía & Infraestructura) | `#061B17` | `#0C332B` | `#059669` | `#FFFFFF` | `#F3F7F5` | `#D1DFD9` |

---

## 2. Hero Scroll-Driven: Objeto Realista + Tipografía Monumental

- Coloca la tipografía gigante (`font-size: clamp(4rem, 11vw, 11.5rem)`) en capa posterior (`z-index: 1`) y la fotografía de estudio del objeto protagónico sobre fondo `#F4F6FA` en capa intermedia (`z-index: 2`).
- Al hacer scroll (`0 → 1` dentro de la zona del Hero):
  - El objeto se desplaza horizontalmente (`translate3d(calc(var(--scroll-p) * 28%), 0, 0)`) simulando arranque/movimiento físico real.
  - La tipografía monumental entra en foco con ligero parallax inverso (`translate3d(calc(var(--scroll-p) * -6%), 0, 0)`).

```js
window.addEventListener("scroll", () => {
  const rect = heroSection.getBoundingClientRect();
  const maxTravel = Math.max(rect.height * 0.85, 1);
  const progress = Math.max(0, Math.min(1, -rect.top / maxTravel));
  heroSection.style.setProperty("--hero-p", progress.toFixed(4));
}, { passive: true });
```

---

## 3. Scroll Text Reveal (Palabras que se Iluminan al Bajar)

Envuelve cada palabra de una declaración clave en `<span class="reveal-word">` y enciende su opacidad (`0.22 → 1`) secuencialmente según el progreso de scroll de la sección (con fallback automático a `1` en `prefers-reduced-motion`).

---

## 4. Widget Funcional del Software (Cotizador Interactivo)

En lugar de un formulario pasivo de contacto, incrusta una calculadora operativa con estado real:
- Selectores de origen, destino, peso/volumen y modalidad (`Carretera`, `Marítimo`, `Aéreo`).
- Cálculo determinista instantáneo de rango estimado (`$2,100 – $2,800`), tiempo de tránsito (`3–4 días`) y huella de CO₂, actualizándose en vivo con `tabular-nums`.
- Botón de confirmación interactivo con código de referencia sintético generado (`VC-2027-XXXX`).
