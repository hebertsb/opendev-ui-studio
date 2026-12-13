# Paletas Cromáticas Vivas y 6 Ambientes Globales

## 1. Los 6 Ambientes Globales (Fondo + Auroras Suaves)

Usa `body[data-theme="..."]` con un botón en el encabezado para alternar en vivo y guardar preferencia en `localStorage`.

| ID | Nombre | Sensación | Colores de Aurora |
| :--- | :--- | :--- | :--- |
| `aurora-pearl` | Aurora Pearl | Luminoso fresco (por defecto) | `#F6F4EF` + Cian `#38BDF8`, Coral `#FB7185`, Menta `#34D399` |
| `solar-citrus` | Solar Citrus | Cálido energético (landing ventas/marca) | `#FFF8F0` + Mandarina `#FB923C`, Oro `#FACC15`, Rosa `#F43F5E` |
| `ocean-prism` | Ocean Prism | Tecnológico limpio (SaaS / DevTools) | `#F0F7FF` + Cobalto `#2563EB`, Aqua `#06B6D4`, Iris `#7C3AED` |
| `mint-studio` | Mint Studio | Productividad / Finanzas / Salud | `#F1FBF7` + Esmeralda `#10B981`, Lima `#84CC16`, Turquesa `#14B8A6` |
| `berry-pop` | Berry Pop | Creativo / Moda / Contenido viral | `#FDF3FB` + Fucsia `#D946EF`, Coral `#F43F5E`, Violeta `#7C3AED` |
| `obsidian-neon` | Obsidian Neon | Modo nocturno luminoso (nunca gris apagado) | `#090B16` + Cian Neón `#06B6D4`, Magenta `#EC4899`, Lima `#84CC16` |

### Variables base recomendadas

```css
:root {
  --canvas: #f6f4ef;
  --surface: rgba(255, 255, 255, 0.78);
  --surface-strong: rgba(255, 255, 255, 0.94);
  --ink: #0f172a;
  --ink-soft: #475569;
  --line: rgba(15, 23, 42, 0.09);
  --active-accent: #2563eb;
  --active-gradient: linear-gradient(135deg, #2563eb 0%, #06b6d4 52%, #7c3aed 100%);
  --active-soft: rgba(37, 99, 235, 0.16);
}
```

## 2. Las 12 Paletas Vivas para Tarjetas, Láminas y Esfera 3D

Cada producto, servicio o caso de estudio recibe su propia firma cromática. Al seleccionarlo, actualiza `--active-accent`, `--active-gradient` y `--active-soft` en `:root` para que toda la interfaz respire con ese proyecto.

```js
export const CHROMATIC_PALETTES = [
  { id: "cobalto-cian", name: "Cobalto & Cian", gradient: "linear-gradient(135deg, #2563EB 0%, #06B6D4 52%, #7C3AED 100%)", accent: "#2563EB", accentSoft: "rgba(37, 99, 235, 0.16)" },
  { id: "esmeralda-lima", name: "Esmeralda & Lima", gradient: "linear-gradient(135deg, #059669 0%, #10B981 55%, #84CC16 100%)", accent: "#059669", accentSoft: "rgba(5, 150, 105, 0.16)" },
  { id: "coral-magenta", name: "Coral & Magenta", gradient: "linear-gradient(135deg, #F43F5E 0%, #FB923C 52%, #D946EF 100%)", accent: "#F43F5E", accentSoft: "rgba(244, 63, 94, 0.16)" },
  { id: "indigo-cielo", name: "Índigo & Cielo", gradient: "linear-gradient(135deg, #4F46E5 0%, #0EA5E9 100%)", accent: "#4F46E5", accentSoft: "rgba(79, 70, 229, 0.15)" },
  { id: "naranja-rosa", name: "Naranja & Rosa", gradient: "linear-gradient(135deg, #EA580C 0%, #EC4899 100%)", accent: "#EA580C", accentSoft: "rgba(234, 88, 12, 0.15)" },
  { id: "violeta-fucsia", name: "Violeta & Fucsia", gradient: "linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #F59E0B 100%)", accent: "#7C3AED", accentSoft: "rgba(124, 58, 237, 0.16)" },
  { id: "turquesa-neon", name: "Turquesa Neón", gradient: "linear-gradient(135deg, #0D9488 0%, #06B6D4 50%, #34D399 100%)", accent: "#0D9488", accentSoft: "rgba(13, 148, 136, 0.16)" },
  { id: "rubi-fuego", name: "Rubí & Fuego", gradient: "linear-gradient(135deg, #DC2626 0%, #F97316 58%, #FACC15 100%)", accent: "#DC2626", accentSoft: "rgba(220, 38, 38, 0.16)" },
  { id: "oro-ambar", name: "Oro & Ámbar", gradient: "linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #F43F5E 100%)", accent: "#D97706", accentSoft: "rgba(217, 119, 6, 0.16)" },
  { id: "uva-electrica", name: "Uva Eléctrica", gradient: "linear-gradient(135deg, #6D28D9 0%, #A855F7 50%, #38BDF8 100%)", accent: "#6D28D9", accentSoft: "rgba(109, 40, 217, 0.16)" },
  { id: "oceano-profundo", name: "Océano Profundo", gradient: "linear-gradient(135deg, #1D4ED8 0%, #0284C7 55%, #10B981 100%)", accent: "#1D4ED8", accentSoft: "rgba(29, 78, 216, 0.16)" },
  { id: "aurora-boreal", name: "Aurora Boreal", gradient: "linear-gradient(135deg, #10B981 0%, #06B6D4 50%, #8B5CF6 100%)", accent: "#0891B2", accentSoft: "rgba(8, 145, 178, 0.16)" },
];
```
