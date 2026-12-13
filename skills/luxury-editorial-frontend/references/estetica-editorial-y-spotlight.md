# Estética Editorial de Alto Contraste y Spotlight Cinematográfico

Tokens, acabados metálicos y patrones interactivos para el **Estilo #3: Luxury Editorial** (cero dependencias externas, 60fps, `DPR ≤ 2`).

---

## 1. Ediciones de Luz y 4 Acabados Metálicos

Usa `html[data-edicion="marfil" | "obsidiana"]` y `html[data-acabado="champan" | "titanio" | "zafiro" | "esmeralda"]`.

| Acabado | Tono Principal | Brillo Especular | Uso ideal |
| :--- | :--- | :--- | :--- |
| `champan` | `#B08D57` | `#E6CFA8` | Relojería, arquitectura, hospitalidad, moda |
| `titanio` | `#6B7280` | `#E2E8F0` | Hardware flagship, audio hi-fi, dispositivos Apple-style |
| `zafiro` | `#2E5AAC` | `#93C5FD` | Software institucional premium, banca privada, aviación |
| `esmeralda` | `#1F6F54` | `#6EE7B7` | Diseño sostenible de lujo, joyería, editorial botánica |

```css
html[data-edicion="marfil"] {
  --canvas: #f5f2eb;
  --surface: rgba(255, 253, 249, 0.82);
  --ink: #141210;
  --ink-soft: #5a534a;
  --hairline: rgba(20, 18, 16, 0.12);
}

html[data-edicion="obsidiana"] {
  --canvas: #0a0a0c;
  --surface: rgba(18, 18, 22, 0.84);
  --ink: #f3efe6;
  --ink-soft: #a39d92;
  --hairline: rgba(243, 239, 230, 0.14);
}
```

---

## 2. Escenario Spotlight Cinematográfico (Luz Especular Reactiva al Cursor)

Renderiza una pieza escultórica central (anillos fresados concéntricos, bisel metálico con gradiente angular giratorio y dial de precisión) iluminada por una fuente de luz radial `(lx, ly)` que sigue suavemente al cursor con interpolación lineal (`lx += (tx - lx) * 0.08`):

- Cuando el cursor sale del lienzo, la luz describe un recorrido respiratorio lento (`Math.cos(t * 0.55)`).
- El brillo especular en el bisel se calcula con `Math.atan2(ly - cy, lx - cx)` para rotar el `createConicGradient` (o gradiente lineal orientado) en tiempo real.
- Usar siempre `IntersectionObserver` para pausar el loop cuando la sección sale de pantalla.

---

## 3. Comparador Interactivo de Cortina (Acabado Día vs Estudio Nocturno)

Divisor vertical controlado por `pointerdown`/`pointermove` y accesible por teclado (`<input type="range">` o `role="slider"`):

```css
.curtain-after {
  clip-path: inset(0 calc(100% - var(--split, 52%)) 0 0);
}
.curtain-handle {
  left: var(--split, 52%);
}
```

---

## 4. Índice Editorial de Capítulos (`01–04`)

- Lista de filas separadas únicamente por `border-bottom: 1px solid var(--hairline)` (sin cajas redundantes).
- Al pasar el cursor o hacer clic en un capítulo, el número de índice en `JetBrains Mono` adquiere el acabado metálico activo, la fila desliza suavemente `6px` a la derecha y el visor enmarcado lateral cambia de lámina arquitectónica en vivo.
