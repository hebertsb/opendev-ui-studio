# Sistema Día/Noche con `color-mix()` y Biblioteca Canvas Corporativa

Tokens y patrones de ingeniería visual para el **Estilo #2: Corporate Precision** (cero dependencias externas, 60fps, `DPR ≤ 2`).

---

## 1. Sistema Dual Día/Noche + 5 Acentos Ejecutivos

Aplica `data-tema="claro" | "oscuro"` y `data-acento="esmeralda" | "indigo" | "cian" | "coral" | "lima"` sobre `<html>` con persistencia en `localStorage`.

| Acento | Primario | Secundario | Terciario | Uso sugerido |
| :--- | :--- | :--- | :--- | :--- |
| `esmeralda` | `#059669` | `#0891B2` | `#10B981` | Infraestructura, Finanzas, Energía, ESG |
| `indigo` | `#4F46E5` | `#2563EB` | `#7C3AED` | Cloud Enterprise, SaaS B2B, LegalTech |
| `cian` | `#0284C7` | `#06B6D4` | `#38BDF8` | Ciberseguridad, Datos, Telecom |
| `coral` | `#E11D48` | `#F97316` | `#FB7185` | Consultoría Estratégica, Banca Moderna |
| `lima` | `#65A30D` | `#10B981` | `#84CC16` | Logística Verde, Industria 4.0, AgTech |

```css
html[data-tema="claro"] .bg-canvas-base {
  background-image:
    radial-gradient(ellipse 52% 46% at 8% 4%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 72%),
    radial-gradient(ellipse 52% 48% at 94% 8%, color-mix(in srgb, var(--accent-2) 15%, transparent), transparent 72%),
    radial-gradient(ellipse 46% 42% at 62% 96%, color-mix(in srgb, var(--accent-3) 12%, transparent), transparent 70%);
}

html[data-tema="oscuro"] .bg-canvas-base {
  background-image:
    radial-gradient(ellipse 54% 48% at 10% 6%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 72%),
    radial-gradient(ellipse 50% 46% at 92% 12%, color-mix(in srgb, var(--accent-2) 18%, transparent), transparent 72%),
    radial-gradient(ellipse 46% 42% at 55% 96%, color-mix(in srgb, var(--accent-3) 14%, transparent), transparent 70%);
}
```

---

## 2. Constelación de Nodos + 3 Elipses Orbitales con Repulsión

- Nodos ligeros (`34–46`) conectados cuando `dist < 130px`.
- Repulsión orgánica cuando el puntero se acerca (`distM < 155px`).
- 3 elipses rotando en sentidos opuestos detrás de la malla para transmitir arquitectura y conectividad sin saturar la lectura del Hero.

---

## 3. Isotipo 3D Arrastrable con Proyección Perspectiva e Inercia

Proyecta un hexágono/emblema corporativo en 3 planos (`z = +22`, `z = 0`, `z = -22`) unidos por aristas de profundidad:

```js
function project3D(x, y, z, rotX, rotY, w, h) {
  const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
  const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
  const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
  const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
  const fov = 290;
  const scale = fov / (fov + z2 + 120);
  return { x: w / 2 + x1 * scale, y: h / 2 + y2 * scale, z: z2 };
}
```

---

## 4. Los 4 Micro-Canvases de Servicios Corporativos

Reemplaza ilustraciones genéricas por visualizadores geométricos en vivo (`180px` de alto):
1. **Pipeline de Flujo:** 3 nodos de proceso unidos por línea base y paquetes luminosos con trayectoria senoidal `py = h * 0.5 + Math.sin(prog * Math.PI * 4 + t) * 14`.
2. **Núcleo Orbital Multi-Satélite:** anillo punteado (`setLineDash([5, 6])`), núcleo con pulso radial y 4 satélites orbitando.
3. **Ondas Isométricas de Expansión:** 6 elipses concéntricas expandiéndose desde una pila de infraestructura central.
4. **Radar con Haz Giratorio y Blips con Decaimiento:** sector giratorio que ilumina objetivos al pasar y los desvanece suavemente.

---

## 5. Marquee Infinito Fluido Pausable

Duplica el track en flex (`width: max-content`), aplica máscara suave en bordes (`mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent)`), anima `translateX(0) -> translateX(-50%)` en `28s linear infinite` y pausa con `:hover { animation-play-state: paused; }`.
