# Adaptación Multi-Framework (React, Next.js, Vue, Angular, Astro, Svelte y HTML Vanilla)

Todos los patrones de **Chromatic Motion** se basan en **CSS Custom Properties** (`--canvas`, `--active-accent`, `--active-gradient`, `--active-soft`), trigonometría pura y APIs nativas del navegador (`requestAnimationFrame`, `PointerEvent`, `<canvas>` 2D y `<svg>`). No requieren dependencias externas pesadas.

---

## 1. Regla Universal de Ciclo de Vida

Sea cual sea el framework, encapsula siempre cada animación o canvas siguiendo estas 4 reglas:

1. **Cancela `requestAnimationFrame` al desmontar** (`cancelAnimationFrame(rafId)`) y remueve `ResizeObserver` / listeners de `pointermove` para evitar fugas de memoria.
2. **Limita `devicePixelRatio` a `Math.min(window.devicePixelRatio || 1, 2)`** en todos los `<canvas>` para mantener 60fps en pantallas Retina/4K.
3. **Respeta `window.matchMedia("(prefers-reduced-motion: reduce)")`:** reduce velocidad o desactiva movimiento continuo cuando el usuario lo solicita.
4. **Tokens globales en `:root` y `body[data-theme]`:** sincroniza `--active-accent`, `--active-gradient` y `--active-soft` en `document.documentElement.style.setProperty(...)` para que el ambiente responda sin provocar re-renders masivos del árbol virtual.

---

## 2. React / Next.js (App Router) / Vite

- En **Next.js App Router**, marca los componentes interactivos (Esfera 3D, Dock Elástico, Campo Magnético) con `"use client";`.
- Evita guardar el ángulo de la Esfera 3D o las coordenadas del mouse en `useState` por frame; usa `useRef` y actualiza `transform` directo sobre los nodos DOM o `<canvas>` dentro de `useEffect`:

```tsx
"use client";
import { useEffect, useRef } from "react";

export function MagneticFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const loop = (ts: number) => {
      // Dibuja el campo magnético de flechas usando ts * 0.001
      if (!reduced) rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-[360px] block" />;
}
```

- Con **Tailwind CSS**: define las variables `--canvas`, `--surface`, `--active-accent` en `globals.css` y consúmelas con clases arbitrarias (`bg-[var(--surface)]`, `border-[var(--line)]`, `text-[var(--ink)]`) o en `@theme` (Tailwind v4).

---

## 3. Vue 3 / Nuxt 3

- Usa `<script setup lang="ts">`, `ref<HTMLCanvasElement | null>(null)`, `onMounted` y `onBeforeUnmount`.
- En **Nuxt 3**, envuelve el componente de Esfera 3D o Canvas en `<ClientOnly>` si depende de `window.innerWidth` al hidratar, o inicializa todo dentro de `onMounted`.

```vue
<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

const canvasRef = ref<HTMLCanvasElement | null>(null);
let rafId = 0;

onMounted(() => {
  if (!canvasRef.value) return;
  const tick = () => {
    // Render 60fps
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
});

onBeforeUnmount(() => cancelAnimationFrame(rafId));
</script>
```

---

## 4. Angular (Standalone Components, v17+)

- Usa `afterNextRender()` (SSR-safe) y ejecuta el loop `requestAnimationFrame` fuera de la zona de detección de cambios (`NgZone.runOutsideAngular`) para no disparar Change Detection 60 veces por segundo.
- Limpia el loop en `DestroyRef.onDestroy(() => cancelAnimationFrame(rafId))`.

```ts
afterNextRender(() => {
  this.ngZone.runOutsideAngular(() => {
    const tick = () => {
      this.drawFrame();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  });
});
```

---

## 5. Astro

- Renderiza el layout estructural, tipografía y tarjetas estáticas en HTML puro (cero JS enviado al cliente por defecto).
- Coloca la lógica de la Esfera 3D, el Dock Elástico y el Canvas dentro de un `<script>` del componente `.astro` (o como isla `client:visible` si usas React/Svelte/Vue dentro de Astro).

---

## 6. Svelte / SvelteKit

- Usa una acción reutilizable (`use:magneticTilt`, `use:elasticDock`) o `$effect` (Svelte 5) devolviendo la función de limpieza `() => cancelAnimationFrame(rafId)`.
- Mantén el tema activo en `document.body.dataset.theme = themeId` y persístelo en `localStorage` solo cuando `typeof window !== "undefined"`.

---

## 7. HTML / CSS / JS Vanilla

- Importa un archivo CSS de tokens + un módulo ES (`<script type="module" src="./app.js"></script>`).
- Toma como referencia ejecutable completa `demos/01-chromatic-motion/` en este mismo repositorio.
