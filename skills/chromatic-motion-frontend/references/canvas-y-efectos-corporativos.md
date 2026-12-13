# Efectos Canvas Interactivos y Patrones de Web Corporativa

Biblioteca de efectos visuales en `<canvas>` 2D/3D (cero dependencias externas, 60fps con `devicePixelRatio` limitado a `2`) y transiciones corporativas de alto impacto.

---

## 1. Campo Magnético de Flechas/Vectores que Siguen el Cursor

Grilla de vectores que apuntan suavemente hacia el cursor (y describen una órbita Lissajous automática cuando el cursor sale), aumentando longitud, grosor y brillo cerca del foco. Ideal para secciones de IA, GPU, rendimiento o tecnología interactiva.

```ts
// Dentro del loop requestAnimationFrame:
const tx = mouse.activo ? mouse.x : w * 0.5 + Math.cos(t) * (w * 0.26);
const ty = mouse.activo ? mouse.y : h * 0.5 + Math.sin(t * 1.3) * (h * 0.24);
const paso = 26;

for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const x = offsetX + c * paso;
    const y = offsetY + r * paso;
    const dx = tx - x, dy = ty - y;
    const dist = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    const intensidad = Math.max(0, 1 - dist / 145);
    const len = 6 + intensidad * 7;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.strokeStyle = intensidad > 0.45
      ? `rgba(52, 211, 153, ${0.4 + intensidad * 0.6})`
      : `rgba(34, 211, 238, ${0.18 + intensidad * 0.55})`;
    ctx.lineWidth = 1 + intensidad * 1.1;
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.lineTo(len * 0.5, 0);
    ctx.lineTo(len * 0.15, -3);
    ctx.moveTo(len * 0.5, 0);
    ctx.lineTo(len * 0.15, 3);
    ctx.stroke();
    ctx.restore();
  }
}
```

---

## 2. Constelación de Nodos + Anillos Orbitales con Repulsión al Cursor

Fondo interactivo ligero para Heroes corporativos o de software: nodos conectados dinámicamente por proximidad (`dist < 135`) que se apartan suavemente cuando pasa el cursor (`distM < 160`) sobre 3 elipses orbitales girando en sentidos opuestos.

```ts
// Repulsión suave al cursor:
const dxm = mouse.x - a.x;
const dym = mouse.y - a.y;
const distM = Math.hypot(dxm, dym);
if (distM < 160 && distM > 1) {
  a.x -= (dxm / distM) * 0.45;
  a.y -= (dym / distM) * 0.45;
}
// Conexiones dinámicas por cercanía:
if (dist < 135) {
  const alpha = (1 - dist / 135) * 0.24;
  ctx.strokeStyle = a.acento ? `rgba(16, 185, 129, ${alpha})` : `rgba(34, 211, 238, ${alpha})`;
}
```

---

## 3. Isotipo / Logo 3D Arrastrable con Proyección Perspectiva e Inercia

Proyecta cualquier polígono o isotipo de marca en 3D (cara frontal `z=+16`, cara trasera `z=-16` y núcleo interno) con rotación libre en X/Y por mouse o dedo táctil e inercia suave (`velY = velY * 0.96 + 0.008 * 0.04`). Perfecto para cierres de landing o secciones "Sobre nosotros".

```ts
function proyectar3D(x: number, y: number, z: number, rotX: number, rotY: number, w: number, h: number) {
  const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
  const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
  const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
  const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
  const fov = 260;
  const escala = fov / (fov + z2 + 90);
  return { x: w / 2 + x1 * escala, y: h / 2 + y2 * escala, z: z2 };
}
```

---

## 4. Visualizadores Animados de Servicios (Sin Ilustraciones Stock)

Reemplaza íconos genéricos de características con micro-canvases vivos de `180–220px`:
- **Pipeline de Flujo:** 3 nodos de proceso conectados por una línea de flujo donde viajan paquetes luminosos con trayectoria senoidal (`py = h * 0.5 + Math.sin(prog * Math.PI * 4 + t) * 14`).
- **Núcleo Orbital Multi-Satélite:** anillo punteado (`setLineDash([5, 6])`) con núcleo central y 4 nodos satélites orbitando con pulso radial.
- **Ondas Isométricas de Expansión:** 6 elipses concéntricas que se expanden y desvanecen desde una pila central.
- **Radar con Haz Giratorio y Blips con Decaimiento:** sector circular con gradiente lineal rotando que ilumina puntos objetivos y los desvanece progresivamente tras el paso del haz.

---

## 5. Sistema Dual Día/Noche Armonizado con `color-mix()`

Cuando un proyecto corporativo o dashboard requiere **Modo Día + Modo Noche + Selector de Acento** (`esmeralda`, `indigo`, `coral`, `cian`, `lima`), armoniza no solo los botones sino también la tinta del lienzo y los bordes translúcidos con `color-mix(in srgb, ...)`:

```css
html[data-tema="claro"] .bg-canvas-base {
  background-image:
    radial-gradient(ellipse 52% 46% at 8% 4%, color-mix(in srgb, var(--mesh-1) 20%, transparent), transparent 72%),
    radial-gradient(ellipse 52% 48% at 94% 8%, color-mix(in srgb, var(--mesh-2) 19%, transparent), transparent 72%),
    radial-gradient(ellipse 46% 42% at 62% 96%, color-mix(in srgb, var(--mesh-3) 14%, transparent), transparent 70%);
  background-attachment: fixed;
}
```

---

## 6. Marquee Infinito Fluido + Portal de Entrada Cinematográfico

- **Cinta Marquee sin saltos:** duplica el track en flex (`width: max-content`), anima `translateX(0) -> translateX(-50%)` en `30s linear infinite`, y pausa suavemente al pasar el cursor (`animation-play-state: paused`).
- **Preloader / Compuerta opcional (1 vez por sesión con `sessionStorage`):** logo flotante sobre doble halo giratorio (`animate-spin` lento a `18s`) + botón "Entrar" y "Omitir presentación", con salida suave `opacity-0 scale-105` en `500ms`.
- **Efectos de portal tecnológico:** línea de escaneo vertical (`scanline`), barrido de progreso (`progress-sweep`) y flotación lenta (`float-slow` ±10px en `5.5s`).
