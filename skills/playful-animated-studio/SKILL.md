---
name: playful-animated-studio
description: Diseña y construye sitios de estudios creativos, agencias de branding, lanzamientos lúdicos y portafolios expresivos con física elástica spring, Modo Rayos-X interactivo (tecla X), Gooey Blob líquido SVG, Cursor Swarm colaborativo, Ink Fill al scroll, selector de canales y Cartas Arrastrables físicas. Incluye verificación visual automática en PC (1440px) y Móvil (393px).
---

# Playful Animated Studio — Estilo #6 de OpenDev UI Studio

Sistema de diseño frontend **creativo, táctil y expresivo**, pensado para estudios de diseño, agencias digitales, marcas jóvenes, productos interactivos y portafolios memorables. Combina **papel crema de estudio + bloques de color saturado**, **física elástica spring**, **huevos de pascua interactivos (`tecla X` → Rayos-X)** e interacciones directas que invitan al visitante a jugar.

## Archivo de referencia (léelo antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| Modo Rayos-X (tecla `X`), Filtro SVG Gooey Blob, Cursor Swarm, Ink Fill, Monitor por Canales y Mazo de Cartas Arrastrables | `references/fisica-ludica-y-rayos-x.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `../chromatic-motion-frontend/references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Definir el Parque de Juegos Interactivo
1. **Lienzo de Estudio + 4 Paletas Lúdicas (`data-tinta="bermellon" | "cobalto" | "menta" | "fucsia"`):** fondo cálido de papel editorial (`#F7F5EE`), tinta carbón (`#121212`), bordes nítidos de `1.5px` y un color protagonista vibrante que tiñe el Gooey Blob, el Ink Fill y los acentos táctiles.
2. **Piezas interactivas con nombre propio (fáciles de pedir a cualquier IA):**
   - **Modo Rayos-X (`X-Ray Blueprint`, tecla `X`):** alterna en vivo una vista wireframe técnica donde la tipografía gigante se vuelve contorno hueco (`-webkit-text-stroke`) y se revelan etiquetas de depuración sobre cada módulo interactivo.
   - **Gooey Blob Líquido (Metaballs SVG):** filtro `<feGaussianBlur>` + `<feColorMatrix>` aplicado a círculos con inercia que se fusionan orgánicamente alrededor del puntero.
   - **Cursor Swarm:** cursores sintéticos con píldoras de rol (`Diseño`, `Motion`, `Código`, `Color`) flotando en el escenario del Hero.
   - **Ink Fill al Scroll:** expansión de tinta líquida sincronizada con la posición de scroll sobre una declaración editorial central.
   - **Monitor Creativo por Canales (`CH 01–04`):** pantalla interactiva con transición de estática rápida y perilla/botones para explorar proyectos.
   - **Draggable Cards Stack:** mazo físico de tarjetas apiladas con rotación escalonada que se arrastran y lanzan al fondo del mazo con rebote elástico.
3. **Ancho completo real:** `max-width: 1420px` en escritorio, limpio y sin desborde (`overflowX = 0px`) en móvil `393px`.

### Paso 2: Tipografía Expresiva y Reglas Anti-Cliché
- **Display Expresivo:** `Bricolage Grotesque` (weights 700/800, tracking `-0.04em`, tamaños monumentales en Hero).
- **Cuerpo:** `Plus Jakarta Sans` (weights 500–700).
- **Etiquetas Técnicas / Blueprint / Teclas:** `JetBrains Mono` (weights 500–700).
- **Prohibido:**
  - Emojis como íconos de interfaz (usa SVGs geométricos limpios).
  - Marcas, clientes o nombres copiados de estudios reales (usa siempre datos 100% sintéticos).
  - Botones con texto partido en dos líneas (`white-space: nowrap`).

### Paso 3: Rendimiento 60fps y Accesibilidad
- Pausa los bucles de animación del Gooey Blob y Cursor Swarm fuera del viewport con `IntersectionObserver`.
- Respeta `@media (prefers-reduced-motion: reduce)` y permite operar el mazo de cartas y el selector de canales tanto con mouse/táctil como con clic/teclado.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Verifica render real con Playwright + Chrome local en **Escritorio (`1440×900`)** y **Móvil (`393×852`)**, confirmando `pageerror = []`, `overflowX = 0px` y `hiddenReveals = 0`.

### Paso 5: Entrega
Entrega enlaces clicables, capturas PC/Móvil y video demo en `MP4`/`WebM` + `GIF` mostrando Rayos-X (`X`), Gooey Blob, canales y cartas arrastrables.
