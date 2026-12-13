---
name: chromatic-motion-frontend
description: Diseña y construye landing pages, catálogos, portafolios y web apps con estética cromática viva, animaciones interactivas 3D (carrusel esférico, láminas expansibles, dock elástico, botones magnéticos, tilt 3D), cero clichés de IA y verificación visual automática en PC y móvil. Úsala siempre que el usuario pida crear o rediseñar una página web, landing page, interfaz visual o mostrar cómo quedó un diseño frontend.
---

# Chromatic Motion Frontend Studio

Sistema completo para diseñar, programar y verificar visualmente interfaces web vivas, modernas y diferenciadas (nivel estudio creativo / Awwwards), evitando por completo el look "hecho con plantilla de IA".

## Archivos de referencia (léelos antes de programar)

| Qué necesitás | Archivo |
| :--- | :--- |
| 6 ambientes globales + 12 paletas cromáticas vivas en CSS/JS | `references/paletas-y-temas.md` |
| Esfera 3D, Dock Elástico, Láminas Expansibles, Botones Magnéticos y Tilt 3D | `references/patrones-animacion-3d.md` |
| Efectos Canvas interactivos (Flechas Magnéticas, Constelación de Nodos, Logo 3D giratorio, Radar, Pipeline, Marquee y Sistema Día/Noche `color-mix`) | `references/canvas-y-efectos-corporativos.md` |
| Adaptación multi-framework (React/Next.js, Vue/Nuxt, Angular, Astro, Svelte, Tailwind y HTML Vanilla) | `references/adaptacion-frameworks.md` |

---

## Flujo de Trabajo Obligatorio (5 Pasos)

### Paso 1: Definir el concepto visual (antes de escribir código)
Antes de generar HTML/CSS/React, define 4 decisiones concretas:
1. **Ambiente base:** luminoso con auroras suaves (`aurora-pearl`, `solar-citrus`, `ocean-prism`, `mint-studio`, `berry-pop`) + selector rápido para incluir `obsidian-neon` si el visitante prefiere noche.
2. **Pieza protagonista interactiva:** elige la interacción central que hará memorable la página:
   - *Catálogo / Portafolio / Showcase de productos:* **Carrusel Esférico 3D arrastrable** sincronizado con una tarjeta spotlight viva.
   - *Servicios / Características / Casos de éxito:* **Láminas Horizontales Expansibles** a todo color (que pasan a acordeón vertical en móvil) o **Micro-Canvases animados** (campo magnético de flechas, pipeline de flujo, radar, núcleo orbital).
   - *Web Corporativa / SaaS / Marca Tech:* **Constelación de nodos con repulsión al cursor**, **Isotipo 3D giratorio con inercia**, **Marquee infinito pausable** y sistema dual **Día/Noche armonizado con `color-mix()`**.
   - *Navegación / Categorías:* **Dock Elástico** con indicador deslizante con overshoot y cuerda SVG que vibra al cambiar.
3. **Activos visuales reales:** busca primero capturas reales, logos o fotos dentro del proyecto del usuario. Si un elemento no tiene captura, genera un **póster geométrico vectorial propio** dentro de su gradiente (nunca pongas emojis como íconos ni imágenes recicladas que no corresponden).
4. **Ancho completo real:** `max-width: 1380px–1460px` con grid responsive (`12 columnas` en hero, `repeat(auto-fill, minmax(305px, 1fr))` en catálogos) para aprovechar monitores grandes sin espacios muertos laterales y compactarse limpio en `393px` móvil.

### Paso 2: Estructura Tipográfica y Anti-Cliché
- **Display:** `Bricolage Grotesque` (weights 700/800, tracking `-0.03em` a `-0.04em`, line-height `0.98–1.08`).
- **Cuerpo:** `Plus Jakarta Sans` (weights 400–700).
- **Datos / Badges / Versiones:** `JetBrains Mono` (weights 500/700).
- **Prohibido:**
  - Emojis como íconos de botones o encabezados (usa SVG inline con `stroke-width: 2.2` y `stroke-linecap: round`).
  - Etiquetas ALL-CAPS repetitivas encima de cada bloque.
  - Botones con texto partido en dos líneas (usa siempre `white-space: nowrap`).
  - Secciones que dependan solo de `IntersectionObserver` sin fallback (agrega siempre un fallback de 500ms para que ninguna sección quede invisible en `opacity: 0`).

### Paso 3: Construir la Interfaz con Interacciones Reales
Lee `references/paletas-y-temas.md` y `references/patrones-animacion-3d.md` e implementa:
- Sincronización cromática en vivo (`document.documentElement.style.setProperty("--active-gradient", ...)`): al girar la esfera o cambiar de ítem, el brillo ambiental y los botones cambian de matiz suavemente.
- Botones magnéticos con barrido de luz (`.btn-sheen`) en las acciones principales.
- Efecto micro-tilt 3D (`perspective(900px) rotateX/rotateY`) en las tarjetas del catálogo al mover el cursor.
- Soporte completo de `@media (prefers-reduced-motion: reduce)`.

### Paso 4: Verificación Visual Automática (PC + Móvil)
Antes de responder al usuario, verifica la interfaz **realmente renderizada** con Playwright + Chrome local (`channel="chrome"`), comprobando que `pageerror` sea `[]`:

```powershell
# Ajusta la ruta de python con playwright y la URL local o file:///
python -c "
from playwright.sync_api import sync_playwright
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', headless=True)
    for name, vp in [('desktop', {'width': 1440, 'height': 900}), ('mobile', {'width': 393, 'height': 852})]:
        ctx = b.new_context(viewport=vp, device_scale_factor=2)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(f'{name}: {e}'))
        pg.goto('URL_DEL_PROYECTO', wait_until='networkidle')
        pg.wait_for_timeout(900)
        pg.screenshot(path=f'preview_{name}.png', full_page=True)
        ctx.close()
    b.close()
print('ERRORS:', errs)
"
```

Inspecciona **ambas capturas** (`preview_desktop.png` y `preview_mobile.png`) con `read_file` y revisa:
- [ ] Cero espacios muertos a los lados en escritorio (`1440px`).
- [ ] Ningún botón o badge se parte en 2 líneas en móvil (`393px`).
- [ ] Todas las secciones se ven completas (nada atrapado en `opacity: 0`).
- [ ] Ninguna tarjeta del carrusel 3D se corta bruscamente (usa `mask-image` suave en los bordes).
- [ ] Cero emojis y cero errores en consola.

Si detectas cualquier detalle visual, **corrígelo y vuelve a capturar** antes de entregar.

### Paso 5: Mostrar el Resultado al Usuario
- Entrega enlaces clicables `file:///` al proyecto y a las vistas previas (o abre la vista previa en navegador si el usuario lo pidió).
- Si deseas mostrar las capturas embebidas en un resumen visual estructurado, cópialas primero al directorio de artifacts y muéstralas en un carrusel de comparación Escritorio vs Móvil.
