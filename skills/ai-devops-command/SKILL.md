---
name: ai-devops-command
description: Diseña centros de comando técnicos para monitoreo de agentes de IA, pipelines CI/CD, observabilidad SRE y telemetría en tiempo real con Radar Canvas vivo, flujo de despliegue interactivo, consola de logs filtrable y modo dual Día Técnico / Comando Nocturno. Úsala para paneles DevOps, MLOps, plataformas de agentes, NOCs o observabilidad cloud.
---

# Estilo #9 — AI & DevOps Command (`OpenDev UI Studio`)

Centro de control técnico de alta densidad legible para **flotas de agentes de IA, infraestructura cloud, observabilidad SRE y pipelines de despliegue**. Combina la claridad diurna de un plano técnico luminoso con un modo **Comando Nocturno** de precisión (nunca un fondo negro genérico vacío), telemetría tabular viva y controles que ejecutan acciones reales.

---

## 1. Filosofía Visual y Reglas Obligatorias

1. **Dualidad Técnica Real (Día Técnico + Comando Nocturno):**
   - **Modo Día Técnico (defecto):** lienzo `#F4F7FB` con retícula sutil de ingeniería (`24px`), tarjetas blancas con borde preciso (`1px solid rgba(15,23,42,0.09)`), tipografía oscura de alto contraste (`#0F172A`) y acentos semánticos nítidos.
   - **Modo Comando Nocturno (`data-tema="oscuro"`):** obsidiana pizarra profunda (`#0A101B`) con paneles elevados (`#111A2B`), trazos finos y acentos luminosos de telemetría. Cambio instantáneo sin transiciones desfasadas que provoquen parpadeos de contraste.
2. **3 Acentos Tácticos + Semántica de Estado Invariable:**
   - **Cian Telemetría (defecto):** `--accent: #0284C7`, `--accent-2: #06B6D4`.
   - **Esmeralda SRE:** `--accent: #059669`, `--accent-2: #10B981`.
   - **Índigo Neural:** `--accent: #4F46E5`, `--accent-2: #8B5CF6`.
   - **Estados semánticos fijos (no cambian con el acento):** `OK` (`#059669` / `#10B981`), `WARN` (`#D97706` / `#F59E0B`), `CRIT` (`#E11D48` / `#FB7185`).
3. **Tipografía de Ingeniería:**
   - Títulos y KPIs: `Bricolage Grotesque` o `Space Grotesk` (`700–800`, `font-variant-numeric: tabular-nums`).
   - Interfaz: `Plus Jakarta Sans` (`400–700`).
   - Logs, métricas, latencias, versiones y badges: `JetBrains Mono` (`500–700`).
4. **Cero Clichés y Cero Emojis:**
   - Todos los íconos son `<svg>` vectoriales geométricos.
   - Los 4 KPIs superiores comparten estrictamente la misma línea base (`white-space: nowrap` en encabezados y valores numéricos tabulares).

---

## 2. Arquitectura del Centro de Comando (6 Bloques Clave)

1. **Topbar de Operaciones (`topbar`):**
   - Marca + selector de clúster/región (`andes-east-1`, `pacifico-west-2`), selector de 3 acentos tácticos, botón `Desplegar` / `Simular Incidente`, botón de paleta de comandos (`Ctrl+K`) y toggle Día Técnico / Comando Nocturno.
2. **Cinta de 4 KPIs Tabulares (`kpi-strip`):**
   - `AGENTES ACTIVOS`, `LATENCIA P95`, `TOKENS / SEG`, `USO GPU / CÓMPUTO`. Todos reaccionan en vivo a pausas, escalados, despliegues e incidentes.
3. **Radar & Topología de Flota IA en Canvas (`#radarCanvas`):**
   - Barrido radial suave + nodos orbitales representando agentes/servicios con pulsos de tráfico, estado de salud en color semántico y selección interactiva por clic o chip.
   - **Regla de rendimiento:** pausar `requestAnimationFrame` automáticamente cuando el canvas sale del viewport mediante `IntersectionObserver` y limitar `devicePixelRatio <= 2`.
4. **Pipeline de Despliegue Interactivo en 5 Etapas (`pipeline-panel`):**
   - Secuencia animada real (`Lint & AST` -> `Eval Agentes` -> `Canary 15%` -> `Mesh Sync` -> `Producción`) disparada desde `Desplegar v4.9`, actualizando KPIs y consola en cada etapa.
5. **Flota de Agentes con Control Directo (`agents-grid`) + Sparkline de Latencia:**
   - Tarjetas compactas con tasa de tokens, latencia individual, réplicas y botones de 1 clic (`Pausar/Activar`, `+1 réplica`, `Auto-remediar`).
6. **Consola de Trazas en Vivo (`log-console`):**
   - Flujo cronológico monospace con filtros por severidad (`Todos`, `INFO`, `DEPLOY`, `ALERTA`) y exportación/limpieza instantánea.

---

## 3. Verificación Obligatoria y Referencias

- Consulta `references/radar-y-pipeline-devops.md` para los patrones exactos de Radar Canvas eficiente, máquina de estados del pipeline y tabla de tokens Día/Noche.
- Antes de entregar, verifica siempre con Playwright en **Escritorio (`1440×900`)** y **Móvil (`393×852`)** comprobando `overflowX = 0px`, `ERRORS: []` y legibilidad en ambos modos (Día Técnico y Comando Nocturno).
