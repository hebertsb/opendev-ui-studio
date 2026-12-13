#!/usr/bin/env bash
# Instalador universal de OpenDev UI Studio para macOS y Linux.
# Soporta Antigravity, Claude Code, OpenAI Codex CLI, Cursor y Windsurf.
#
# Uso rápido:
#   curl -fsSL https://raw.githubusercontent.com/hebertsb/opendev-ui-studio/main/install.sh | bash
#   ./install.sh --agents all --project-dir /ruta/a/tu/proyecto
#   ./install.sh --agents cursor,claude-code --dry-run

set -euo pipefail

REPO_OWNER="hebertsb"
REPO_NAME="opendev-ui-studio"
REPO_BRANCH="main"
TARBALL_URL="https://github.com/${REPO_OWNER}/${REPO_NAME}/archive/refs/heads/${REPO_BRANCH}.tar.gz"

START_MARKER="<!-- OPENDEV-UI-STUDIO:START -->"
END_MARKER="<!-- OPENDEV-UI-STUDIO:END -->"

AGENTS_ARG="auto"
PROJECT_DIR="$(pwd)"
DRY_RUN=0
UNINSTALL=0

usage() {
  cat <<'EOF'
OpenDev UI Studio — Instalador Universal (macOS / Linux)

Opciones:
  --agents <lista>      auto | all | antigravity,claude-code,codex,cursor,windsurf
  --project-dir <ruta>  Directorio destino para reglas de proyecto (por defecto: pwd)
  --dry-run             Muestra los cambios sin escribir archivos
  --uninstall           Desinstala el plugin y limpia bloques gestionados
  -h, --help            Muestra esta ayuda
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --agents)
      AGENTS_ARG="${2:-auto}"
      shift 2
      ;;
    --project-dir)
      PROJECT_DIR="${2:-$(pwd)}"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    --uninstall)
      UNINSTALL=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "[!!] Opción desconocida: $1" >&2
      usage
      exit 1
      ;;
  esac
done

info() { printf '\033[36m[OpenDev UI Studio]\033[0m %s\n' "$1"; }
ok()   { printf '  \033[32m[OK]\033[0m %s\n' "$1"; }
warn() { printf '  \033[33m[!!]\033[0m %s\n' "$1"; }

copy_dir_clean() {
  local src="$1"
  local dst="$2"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    ok "(DryRun) Copiar $src -> $dst"
    return
  fi
  rm -rf "$dst"
  mkdir -p "$(dirname "$dst")"
  cp -R "$src" "$dst"
  ok "Instalado en $dst"
}

upsert_managed_block() {
  local target_file="$1"
  local snippet_file="$2"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    ok "(DryRun) Actualizar bloque gestionado en $target_file"
    return
  fi
  mkdir -p "$(dirname "$target_file")"
  if [[ -f "$target_file" ]]; then
    local tmp_out
    tmp_out="$(mktemp)"
    awk -v start="$START_MARKER" -v end="$END_MARKER" '
      $0 == start { skipping=1; next }
      $0 == end { skipping=0; next }
      !skipping { print }
    ' "$target_file" > "$tmp_out"
    printf '\n' >> "$tmp_out"
    cat "$snippet_file" >> "$tmp_out"
    printf '\n' >> "$tmp_out"
    mv "$tmp_out" "$target_file"
  else
    cp "$snippet_file" "$target_file"
  fi
  ok "Reglas sincronizadas en $target_file"
}

remove_managed_block() {
  local target_file="$1"
  [[ -f "$target_file" ]] || return 0
  if [[ "$DRY_RUN" -eq 1 ]]; then
    ok "(DryRun) Limpiar bloque en $target_file"
    return
  fi
  local tmp_out
  tmp_out="$(mktemp)"
  awk -v start="$START_MARKER" -v end="$END_MARKER" '
    $0 == start { skipping=1; next }
    $0 == end { skipping=0; next }
    !skipping { print }
  ' "$target_file" > "$tmp_out"
  if [[ -z "$(tr -d '[:space:]' < "$tmp_out")" ]]; then
    rm -f "$target_file" "$tmp_out"
    ok "Eliminado archivo gestionado vacío: $target_file"
  else
    mv "$tmp_out" "$target_file"
    ok "Bloque removido de $target_file"
  fi
}

TEMP_DIR=""
cleanup() {
  if [[ -n "$TEMP_DIR" && -d "$TEMP_DIR" ]]; then
    rm -rf "$TEMP_DIR"
  fi
}
trap cleanup EXIT

SCRIPT_DIR=""
if [[ -n "${BASH_SOURCE[0]:-}" && -f "${BASH_SOURCE[0]}" ]]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

SOURCE_ROOT=""
if [[ -n "$SCRIPT_DIR" && -f "$SCRIPT_DIR/plugin.json" ]]; then
  SOURCE_ROOT="$SCRIPT_DIR"
elif [[ -f "$(pwd)/plugin.json" ]]; then
  SOURCE_ROOT="$(pwd)"
elif [[ "$UNINSTALL" -eq 0 ]]; then
  info "Descargando OpenDev UI Studio desde GitHub (${REPO_OWNER}/${REPO_NAME}@${REPO_BRANCH})..."
  TEMP_DIR="$(mktemp -d)"
  curl -fsSL "$TARBALL_URL" | tar -xz -C "$TEMP_DIR"
  SOURCE_ROOT="${TEMP_DIR}/${REPO_NAME}-${REPO_BRANCH}"
fi

SELECTED=()
if [[ "$AGENTS_ARG" == "all" ]]; then
  SELECTED=("antigravity" "claude-code" "codex" "cursor" "windsurf")
elif [[ "$AGENTS_ARG" == "auto" ]]; then
  [[ -d "$HOME/.gemini" ]] && SELECTED+=("antigravity")
  [[ -d "$HOME/.claude" ]] && SELECTED+=("claude-code")
  [[ -d "$HOME/.codex" ]] && SELECTED+=("codex")
  [[ -d "$PROJECT_DIR/.cursor" || -d "$HOME/.cursor" ]] && SELECTED+=("cursor")
  [[ -f "$PROJECT_DIR/.windsurfrules" || -d "$HOME/.codeium/windsurf" ]] && SELECTED+=("windsurf")
  if [[ ${#SELECTED[@]} -eq 0 ]]; then
    warn "No se detectaron agentes previos. Se instalarán Antigravity y reglas de proyecto para Cursor."
    SELECTED=("antigravity" "cursor")
  fi
else
  IFS=',' read -r -a SELECTED <<< "$AGENTS_ARG"
fi

echo ""
info "OpenDev UI Studio v2.0.0 — 12 Estilos + Client Brand Adapter + Galería Showcase"
info "Agentes seleccionados: ${SELECTED[*]}"
info "Directorio de proyecto: $PROJECT_DIR"
[[ "$DRY_RUN" -eq 1 ]] && warn "Modo DryRun activo (no se modificarán archivos)."
echo ""

for raw_agent in "${SELECTED[@]}"; do
  agent="$(echo "$raw_agent" | tr '[:upper:]' '[:lower:]' | xargs)"
  case "$agent" in
    antigravity)
      dest="$HOME/.gemini/config/plugins/opendev-ui-studio"
      if [[ "$UNINSTALL" -eq 1 ]]; then
        if [[ -d "$dest" ]]; then
          if [[ "$DRY_RUN" -eq 1 ]]; then ok "(DryRun) Eliminar $dest"
          else rm -rf "$dest"; ok "Desinstalado Antigravity ($dest)"; fi
        fi
      else
        if [[ "$DRY_RUN" -eq 1 ]]; then
          ok "(DryRun) Instalar plugin Antigravity en $dest"
        else
          rm -rf "$dest"
          mkdir -p "$dest"
          cp "$SOURCE_ROOT/plugin.json" "$SOURCE_ROOT/catalog.json" "$dest/"
          cp -R "$SOURCE_ROOT/assets" "$SOURCE_ROOT/rules" "$SOURCE_ROOT/skills" "$dest/"
          ok "Antigravity listo en $dest"
        fi
      fi
      ;;
    claude-code)
      skills_base="$HOME/.claude/skills"
      plugin_dest="$HOME/.claude/plugins/opendev-ui-studio"
      claude_md="$PROJECT_DIR/CLAUDE.md"
      if [[ "$UNINSTALL" -eq 1 ]]; then
        for s in chromatic-motion-frontend corporate-precision-frontend luxury-editorial-frontend thematic-realism-frontend kinetic-sport-frontend playful-animated-studio fintech-cashflow-dashboard sales-crm-solar ai-devops-command retail-pos-warm logistics-order-tracking interactive-software-sandbox client-brand-adapter; do
          p="$skills_base/$s"
          if [[ -d "$p" ]]; then
            if [[ "$DRY_RUN" -eq 1 ]]; then ok "(DryRun) Eliminar $p"
            else rm -rf "$p"; ok "Eliminado $p"; fi
          fi
        done
        if [[ -d "$plugin_dest" ]]; then
          if [[ "$DRY_RUN" -eq 1 ]]; then ok "(DryRun) Eliminar $plugin_dest"
          else rm -rf "$plugin_dest"; ok "Eliminado $plugin_dest"; fi
        fi
        remove_managed_block "$claude_md"
      else
        for sdir in "$SOURCE_ROOT/skills"/*/; do
          [[ -d "$sdir" ]] || continue
          sname="$(basename "$sdir")"
          copy_dir_clean "$sdir" "$skills_base/$sname"
        done
        copy_dir_clean "$SOURCE_ROOT/adapters/claude-code/.claude-plugin" "$plugin_dest/.claude-plugin"
        copy_dir_clean "$SOURCE_ROOT/skills" "$plugin_dest/skills"
        upsert_managed_block "$claude_md" "$SOURCE_ROOT/adapters/claude-code/CLAUDE.snippet.md"
      fi
      ;;
    codex)
      skills_base="$HOME/.codex/skills"
      agents_md="$PROJECT_DIR/AGENTS.md"
      if [[ "$UNINSTALL" -eq 1 ]]; then
        for s in chromatic-motion-frontend corporate-precision-frontend luxury-editorial-frontend thematic-realism-frontend kinetic-sport-frontend playful-animated-studio fintech-cashflow-dashboard sales-crm-solar ai-devops-command retail-pos-warm logistics-order-tracking interactive-software-sandbox client-brand-adapter; do
          p="$skills_base/$s"
          if [[ -d "$p" ]]; then
            if [[ "$DRY_RUN" -eq 1 ]]; then ok "(DryRun) Eliminar $p"
            else rm -rf "$p"; ok "Eliminado $p"; fi
          fi
        done
        remove_managed_block "$agents_md"
      else
        for sdir in "$SOURCE_ROOT/skills"/*/; do
          [[ -d "$sdir" ]] || continue
          sname="$(basename "$sdir")"
          copy_dir_clean "$sdir" "$skills_base/$sname"
        done
        upsert_managed_block "$agents_md" "$SOURCE_ROOT/adapters/codex/AGENTS.snippet.md"
      fi
      ;;
    cursor)
      cursor_rule="$PROJECT_DIR/.cursor/rules/opendev-ui-studio.mdc"
      if [[ "$UNINSTALL" -eq 1 ]]; then
        if [[ -f "$cursor_rule" ]]; then
          if [[ "$DRY_RUN" -eq 1 ]]; then ok "(DryRun) Eliminar $cursor_rule"
          else rm -f "$cursor_rule"; ok "Eliminado $cursor_rule"; fi
        fi
      else
        if [[ "$DRY_RUN" -eq 1 ]]; then
          ok "(DryRun) Instalar regla Cursor en $cursor_rule"
        else
          mkdir -p "$(dirname "$cursor_rule")"
          cp "$SOURCE_ROOT/adapters/cursor/opendev-ui-studio.mdc" "$cursor_rule"
          ok "Cursor listo en $cursor_rule"
        fi
      fi
      ;;
    windsurf)
      windsurf_file="$PROJECT_DIR/.windsurfrules"
      if [[ "$UNINSTALL" -eq 1 ]]; then
        remove_managed_block "$windsurf_file"
      else
        upsert_managed_block "$windsurf_file" "$SOURCE_ROOT/adapters/windsurf/.windsurfrules"
      fi
      ;;
    *)
      warn "Agente desconocido: '$agent'."
      ;;
  esac
done

echo ""
info "Proceso finalizado. Prueba con: 'Diseña una landing interactiva estilo Chromatic Motion con Esfera 3D y verifícala en PC y móvil.'"
