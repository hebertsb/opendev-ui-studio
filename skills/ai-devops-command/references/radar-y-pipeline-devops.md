# Referencia Técnica — Radar Canvas, Pipeline CI/CD y Tokens (`AI & DevOps Command`)

## 1. Tokens CSS (Día Técnico + Comando Nocturno sin Parpadeo)

```css
:root {
  --accent: #0284c7;
  --accent-2: #06b6d4;
  --accent-soft: rgba(2, 132, 199, 0.12);

  --canvas: #f4f7fb;
  --grid-line: rgba(15, 23, 42, 0.045);
  --surface: rgba(255, 255, 255, 0.94);
  --surface-soft: #eaf0f8;
  --ink: #0f172a;
  --ink-soft: #475569;
  --line: rgba(15, 23, 42, 0.09);
  --line-strong: rgba(15, 23, 42, 0.18);

  --ok: #059669;
  --ok-soft: rgba(5, 150, 105, 0.13);
  --warn: #d97706;
  --warn-soft: rgba(217, 119, 6, 0.14);
  --crit: #e11d48;
  --crit-soft: rgba(225, 29, 72, 0.13);
}

html[data-tema="oscuro"] {
  --canvas: #0a101b;
  --grid-line: rgba(148, 163, 184, 0.06);
  --surface: rgba(17, 26, 43, 0.94);
  --surface-soft: #152136;
  --ink: #f1f5f9;
  --ink-soft: #94a3b8;
  --line: rgba(148, 163, 184, 0.13);
  --line-strong: rgba(148, 163, 184, 0.25);

  --ok: #10b981;
  --ok-soft: rgba(16, 185, 129, 0.16);
  --warn: #f59e0b;
  --warn-soft: rgba(245, 158, 11, 0.16);
  --crit: #fb7185;
  --crit-soft: rgba(251, 113, 133, 0.16);
}
```

> **Regla crítica anti-flash:** evita poner `transition: background-color` o `transition: color` en `body` y contenedores principales si el resto de las tarjetas cambia instantáneamente vía variables CSS; el cambio de tema debe ser limpio y atómico.

---

## 2. Radar Canvas Eficiente (`IntersectionObserver` + `DPR ≤ 2`)

```js
let radarVisible = true;
const io = new IntersectionObserver((entries) => {
  radarVisible = entries[0]?.isIntersecting ?? true;
}, { threshold: 0.05 });
io.observe(canvas);

function drawRadar(now) {
  if (radarVisible && !reducedMotion) {
    // 1. Anillos concéntricos + cruz de coordenadas
    // 2. Barrido angular con gradiente suave
    // 3. Enlaces nodo <-> núcleo central con pulso de paquetes
    // 4. Nodos coloreados según estado (ok / warn / paused) y selección activa
  }
  requestAnimationFrame(drawRadar);
}
```

---

## 3. Máquina de Estados del Pipeline de Despliegue

Cada etapa admite cuatro estados claros (`idle`, `running`, `done`, `alert`):

```js
const PIPELINE_STEPS = [
  { id: "lint",   name: "Lint & AST",   durationMs: 380 },
  { id: "eval",   name: "Eval Agentes", durationMs: 440 },
  { id: "canary", name: "Canary 15%",   durationMs: 460 },
  { id: "mesh",   name: "Mesh Sync",    durationMs: 380 },
  { id: "prod",   name: "Producción",   durationMs: 340 },
];
```

Al completar `Producción`, incrementa la versión activa del clúster, reduce ligeramente la latencia P95 simulada y emite una entrada `DEPLOY` en la consola de trazas en vivo.
