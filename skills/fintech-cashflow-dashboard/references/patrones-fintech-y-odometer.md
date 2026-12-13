# Patrones Fintech: Contador Odometer, Freeze Card 3D y Transacciones Vivas

Recetas nativas (HTML + CSS + JS puro, 0 dependencias) para el **Estilo #7: Fintech & Cash Flow**.

---

## 1. Contador Mecánico Rodante (Odometer / Split-Flap)

Cada dígito numérico se renderiza como una columna de `0` a `9` dentro de una ventana de altura `1em` (`overflow: hidden`):

```css
.odo-digit {
  display: inline-block;
  height: 1.05em;
  overflow: hidden;
  vertical-align: top;
}
.odo-reel {
  display: flex;
  flex-direction: column;
  transition: transform 0.62s cubic-bezier(0.22, 1.12, 0.36, 1);
  will-change: transform;
}
.odo-reel span {
  height: 1.05em;
  line-height: 1.05em;
}
```

Al actualizar el saldo (`renderOdometer(48290.50)`), cada dígito recibe `transform: translateY(-${digit * 10}%)` y un `transition-delay` progresivo (`idx * 26ms`) para generar el efecto mecánico en cascada.

---

## 2. Tarjeta Corporativa 3D + Efecto `Congelar Tarjeta` (Freeze)

- **Micro-Tilt 3D:** `perspective(900px) rotateX(...) rotateY(...)` + brillo especular siguiendo las variables `--mx` y `--my`.
- **Estado Congelado (`.is-frozen`):** añade una capa superpuesta con `backdrop-filter: blur(5px) saturate(0.35)`, patrón cristalino diagonal sutil y un sello `TARJETA CONGELADA` con ícono de candado que aparece en `260ms`.

---

## 3. Inyección Animada de Transacciones

Al confirmar un envío rápido o aprobar un gasto:
1. Inserta el nuevo movimiento al inicio del array de estado y marca `isNew: true`.
2. Renderiza la fila con clase `.tx-row--enter` (`@keyframes txSlideIn` desde `translateY(-14px) scale(0.98)` con destello de borde acentuado).
3. Recalcula y hace rodar el Odometer del saldo, actualiza la barra del mes activo en el gráfico de flujo de caja y refresca el desglose de categorías.
