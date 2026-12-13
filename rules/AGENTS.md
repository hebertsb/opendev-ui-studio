# OpenDev UI Studio — Reglas Permanentes de Diseño Frontend

Aplica estas reglas en **todo** proyecto web, landing page, portafolio, hub o dashboard visual que construyas, usando por defecto el **Estilo #1: Chromatic Motion** (o el estilo del catálogo de OpenDev UI Studio que el usuario solicite), salvo que el usuario pida explícitamente un estilo minimalista monocromático o un sistema corporativo ya cerrado.

## 1. Cero Clichés de IA
- **Nunca** entregues por defecto un fondo azul-marino/negro vacío con una columna angosta centrada (`max-width: 780px`) y márgenes desperdiciados en escritorio.
- **Nunca** uses emojis (`⚡`, `🚀`, `🤖`, `🔥`, `📁`) como íconos de interfaz. Usa **SVG vectoriales geométricos limpios** o **capturas reales del producto**.
- **Evita** las tarjetas idénticas repetitivas con el mismo borde gris y etiquetas ALL-CAPS encima de cada título.

## 2. Espacios Vivos, Adaptativos y Color Combinado
- Diseña **full-width adaptativo** (`max-width: 1380px–1460px` en PC, fluido a tablet y móvil `393px`) aprovechando toda la ventana.
- Usa **lienzos luminosos con auroras cromáticas suaves** y paletas vivas combinadas que reaccionen al contenido activo (cobalto/cian/iris, esmeralda/lima, coral/mandarina/magenta, solar, neón nocturno opcional con botón de cambio de tema).
- Combina tipografía con carácter (`Bricolage Grotesque` / `Plus Jakarta Sans` / `JetBrains Mono` u otras parejas con personalidad clara).

## 3. Interactividad Real (No Páginas Estáticas)
- Incluye al menos **1–2 piezas interactivas memorables** según el proyecto (ver skill `chromatic-motion-frontend`):
  - **Carrusel Esférico 3D arrastrable** con física e inercia.
  - **Láminas horizontales expansibles** (en móvil se convierten en acordeón vertical).
  - **Dock de filtros con cápsula elástica y cuerda SVG animada**.
  - **Efectos Canvas interactivos** (campo de flechas magnéticas que siguen el cursor, constelación de nodos con repulsión, isotipo 3D arrastrable, pipeline/radar animado o marquee infinito).
  - **Botones magnéticos con barrido de luz** y **tarjetas con micro-tilt 3D**.
- Respeta siempre `@media (prefers-reduced-motion: reduce)` y limpia `requestAnimationFrame` / listeners en cualquier framework (React, Next.js, Vue, Angular, Astro, Svelte o HTML Vanilla).

## 4. Verificación Visual Obligatoria Antes de Entregar
- **Nunca** des por terminada una interfaz solo mirando el código.
- Al terminar de crear o rediseñar una interfaz, **renderízala y captúrala** en **Escritorio (`1440×900`)** y **Móvil (`393×852`)** usando Playwright + Chrome local (o el navegador), inspecciona las capturas, corrige cualquier texto cortado, solapamiento o botón partido en 2 líneas, y muéstrale/enlázale el resultado verificado al usuario.
