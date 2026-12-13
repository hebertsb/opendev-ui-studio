# Matriz de Adaptación de Marca, Tokens y Contraste WCAG (`client-brand-adapter`)

## 1. Mapeo Universal de Tokens CSS desde el Color del Cliente

Al adaptar cualquiera de los 12 estilos a un cliente con color primario `HEX_PRIMARY` y secundario `HEX_SECONDARY`:

```css
:root {
  /* 1. Identidad del cliente */
  --client-primary: #2563eb;
  --client-secondary: #0ea5e9;
  --client-soft: color-mix(in srgb, var(--client-primary) 12%, transparent);

  /* 2. Mapeo automático a los aliases de cualquier estilo OpenDev UI Studio */
  --active-accent: var(--client-primary);
  --accent: var(--client-primary);
  --accent-2: var(--client-secondary);
  --accent-soft: var(--client-soft);
  --brand: var(--client-primary);
  --brand-2: var(--client-secondary);
  --brand-soft: var(--client-soft);
  --solar: var(--client-primary);
  --solar-2: var(--client-secondary);
  --route: var(--client-primary);
  --route-2: var(--client-secondary);

  /* 3. Lienzo armonizado al tono del cliente (tintado al 3% para evitar blanco estéril) */
  --canvas: color-mix(in srgb, var(--client-primary) 3%, #fafbfd);
  --surface: #ffffff;
  --surface-soft: color-mix(in srgb, var(--client-primary) 6%, #f1f5f9);
}
```

## 2. Parejas Tipográficas Recomendadas por Personalidad de Marca

| Personalidad del Cliente | Display / Títulos | Cuerpo UI | Datos / Monospace |
| :--- | :--- | :--- | :--- |
| **Tecnológica / Moderna / SaaS** | `Bricolage Grotesque` | `Plus Jakarta Sans` | `JetBrains Mono` |
| **Corporativa / Financiera** | `Space Grotesk` | `Inter` o `Plus Jakarta Sans` | `JetBrains Mono` |
| **Lujo / Editorial / Boutique** | `Cormorant Garamond` | `Plus Jakarta Sans` | `JetBrains Mono` |
| **Deportiva / Energía / Motor** | `Barlow Condensed` | `Plus Jakarta Sans` | `JetBrains Mono` |
| **Artesanal / Gastronomía / Retail** | `Fraunces` o `Bricolage Grotesque` | `Plus Jakarta Sans` | `JetBrains Mono` |

## 3. Checklist Rápido de Entrega a Cliente Real

- [ ] Logo oficial del cliente visible en el header y favicon coherente.
- [ ] Cero nombres sintéticos de las demos de OpenDev UI Studio en HTML, JS, `title` o `meta description`.
- [ ] Contraste verificado en Modo Día y Modo Noche (sin texto blanco sobre botón amarillo/claro).
- [ ] Todas las entradas dinámicas de usuario sanitizadas (`textContent` / escape HTML).
- [ ] `overflowX = 0px` y `pageerror = []` verificados en `1440×900` y `393×852`.
