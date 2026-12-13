<#
.SYNOPSIS
  Instalador universal de OpenDev UI Studio para Windows (PowerShell 5.1+).
  Soporta Antigravity, Claude Code, OpenAI Codex CLI, Cursor y Windsurf.

.EXAMPLE
  .\install.ps1
  .\install.ps1 -Agents antigravity,claude-code,cursor -ProjectDir "C:\mi-proyecto"
  .\install.ps1 -Agents all -DryRun
  irm https://raw.githubusercontent.com/hebertsb/opendev-ui-studio/main/install.ps1 | iex
#>

[CmdletBinding()]
param(
  [string[]]$Agents = @("auto"),
  [string]$ProjectDir = (Get-Location).Path,
  [switch]$DryRun,
  [switch]$Uninstall
)

$ErrorActionPreference = "Stop"

$RepoOwner = "hebertsb"
$RepoName = "opendev-ui-studio"
$RepoBranch = "main"
$ZipUrl = "https://github.com/$RepoOwner/$RepoName/archive/refs/heads/$RepoBranch.zip"

$StartMarker = "<!-- OPENDEV-UI-STUDIO:START -->"
$EndMarker = "<!-- OPENDEV-UI-STUDIO:END -->"

function Write-Info([string]$Msg) { Write-Host "[OpenDev UI Studio] $Msg" -ForegroundColor Cyan }
function Write-Ok([string]$Msg)   { Write-Host "  [OK] $Msg" -ForegroundColor Green }
function Write-Skip([string]$Msg) { Write-Host "  [--] $Msg" -ForegroundColor DarkGray }
function Write-Warn([string]$Msg) { Write-Host "  [!!] $Msg" -ForegroundColor Yellow }

function Copy-DirClean([string]$Source, [string]$Dest) {
  if ($DryRun) {
    Write-Ok "(DryRun) Copiar $Source -> $Dest"
    return
  }
  if (Test-Path $Dest) {
    Remove-Item -Path $Dest -Recurse -Force
  }
  $parent = Split-Path -Parent $Dest
  if ($parent -and -not (Test-Path $parent)) {
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
  }
  Copy-Item -Path $Source -Destination $Dest -Recurse -Force
  Write-Ok "Instalado en $Dest"
}

function Upsert-ManagedBlock([string]$FilePath, [string]$SnippetPath) {
  $snippet = (Get-Content -Path $SnippetPath -Raw -Encoding UTF8).Trim()
  if ($DryRun) {
    Write-Ok "(DryRun) Actualizar bloque gestionado en $FilePath"
    return
  }

  $parent = Split-Path -Parent $FilePath
  if ($parent -and -not (Test-Path $parent)) {
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
  }

  $pattern = [regex]::Escape($StartMarker) + "[\s\S]*?" + [regex]::Escape($EndMarker)
  if (Test-Path $FilePath) {
    $existing = Get-Content -Path $FilePath -Raw -Encoding UTF8
    if ($null -eq $existing) { $existing = "" }
    if ([regex]::IsMatch($existing, $pattern)) {
      $updated = [regex]::Replace($existing, $pattern, $snippet)
    } else {
      $sep = if ($existing.Trim().Length -gt 0) { "`r`n`r`n" } else { "" }
      $updated = $existing.TrimEnd() + $sep + $snippet + "`r`n"
    }
  } else {
    $updated = $snippet + "`r`n"
  }

  [System.IO.File]::WriteAllText($FilePath, $updated, (New-Object System.Text.UTF8Encoding($false)))
  Write-Ok "Reglas sincronizadas en $FilePath"
}

function Remove-ManagedBlock([string]$FilePath) {
  if (-not (Test-Path $FilePath)) { return }
  if ($DryRun) {
    Write-Ok "(DryRun) Limpiar bloque en $FilePath"
    return
  }
  $existing = Get-Content -Path $FilePath -Raw -Encoding UTF8
  if ($null -eq $existing) { return }
  $pattern = "(\r?\n)*" + [regex]::Escape($StartMarker) + "[\s\S]*?" + [regex]::Escape($EndMarker) + "(\r?\n)*"
  if ([regex]::IsMatch($existing, $pattern)) {
    $cleaned = ([regex]::Replace($existing, $pattern, "`r`n")).Trim()
    if ($cleaned.Length -eq 0) {
      Remove-Item -Path $FilePath -Force
      Write-Ok "Eliminado archivo gestionado vacío: $FilePath"
    } else {
      [System.IO.File]::WriteAllText($FilePath, $cleaned + "`r`n", (New-Object System.Text.UTF8Encoding($false)))
      Write-Ok "Bloque removido de $FilePath"
    }
  }
}

# Resolver origen (repo local o descarga remota desde GitHub)
$TempRoot = $null
$SourceRoot = $null

if ($PSScriptRoot -and (Test-Path (Join-Path $PSScriptRoot "plugin.json"))) {
  $SourceRoot = $PSScriptRoot
} elseif (Test-Path (Join-Path (Get-Location).Path "plugin.json")) {
  $SourceRoot = (Get-Location).Path
} elseif (-not $Uninstall) {
  Write-Info "Descargando OpenDev UI Studio desde GitHub ($RepoOwner/$RepoName@$RepoBranch)..."
  $TempRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("opendev-ui-studio-" + [Guid]::NewGuid().ToString("N"))
  New-Item -ItemType Directory -Path $TempRoot -Force | Out-Null
  $zipFile = Join-Path $TempRoot "repo.zip"
  Invoke-WebRequest -Uri $ZipUrl -OutFile $zipFile -UseBasicParsing
  Expand-Archive -Path $zipFile -DestinationPath $TempRoot -Force
  $SourceRoot = Join-Path $TempRoot "$RepoName-$RepoBranch"
}

# Normalizar lista de agentes
$NormalizedAgents = @()
foreach ($entry in $Agents) {
  foreach ($part in ($entry -split ",")) {
    $clean = $part.Trim().ToLowerInvariant()
    if ($clean) { $NormalizedAgents += $clean }
  }
}

$HomeDir = $HOME
$Selected = @()

if ($NormalizedAgents -contains "all") {
  $Selected = @("antigravity", "claude-code", "codex", "cursor", "windsurf")
} elseif ($NormalizedAgents -contains "auto") {
  if (Test-Path (Join-Path $HomeDir ".gemini")) { $Selected += "antigravity" }
  if (Test-Path (Join-Path $HomeDir ".claude")) { $Selected += "claude-code" }
  if (Test-Path (Join-Path $HomeDir ".codex"))  { $Selected += "codex" }
  if ((Test-Path (Join-Path $ProjectDir ".cursor")) -or (Test-Path (Join-Path $HomeDir ".cursor"))) { $Selected += "cursor" }
  if ((Test-Path (Join-Path $ProjectDir ".windsurfrules")) -or (Test-Path (Join-Path $HomeDir ".codeium\windsurf"))) { $Selected += "windsurf" }

  if ($Selected.Count -eq 0) {
    Write-Warn "No se detectaron agentes previos. Se instalarán Antigravity y reglas de proyecto para Cursor."
    $Selected = @("antigravity", "cursor")
  }
} else {
  $Selected = $NormalizedAgents
}

try {
  Write-Host ""
  Write-Info "OpenDev UI Studio v2.0.0 — 12 Estilos + Client Brand Adapter + Galería Showcase"
  Write-Info ("Agentes seleccionados: " + ($Selected -join ", "))
  Write-Info ("Directorio de proyecto: " + $ProjectDir)
  if ($DryRun) { Write-Warn "Modo DryRun activo (no se modificarán archivos)." }
  Write-Host ""

  foreach ($agent in $Selected) {
    switch ($agent) {
      "antigravity" {
        $dest = Join-Path $HomeDir ".gemini\config\plugins\opendev-ui-studio"
        if ($Uninstall) {
          if (Test-Path $dest) {
            if ($DryRun) { Write-Ok "(DryRun) Eliminar $dest" }
            else { Remove-Item -Path $dest -Recurse -Force; Write-Ok "Desinstalado Antigravity ($dest)" }
          } else { Write-Skip "Antigravity no estaba instalado en $dest" }
        } else {
          if ($DryRun) {
            Write-Ok "(DryRun) Instalar plugin Antigravity en $dest"
          } else {
            if (Test-Path $dest) { Remove-Item -Path $dest -Recurse -Force }
            New-Item -ItemType Directory -Path $dest -Force | Out-Null
            Copy-Item (Join-Path $SourceRoot "plugin.json") $dest -Force
            Copy-Item (Join-Path $SourceRoot "catalog.json") $dest -Force
            Copy-Item (Join-Path $SourceRoot "assets") $dest -Recurse -Force
            Copy-Item (Join-Path $SourceRoot "rules") $dest -Recurse -Force
            Copy-Item (Join-Path $SourceRoot "skills") $dest -Recurse -Force
            Write-Ok "Antigravity listo en $dest"
          }
        }
      }

      "claude-code" {
        $skillsBase = Join-Path $HomeDir ".claude\skills"
        $pluginDest = Join-Path $HomeDir ".claude\plugins\opendev-ui-studio"
        $claudeMd = Join-Path $ProjectDir "CLAUDE.md"
        $skillDirs = if ($SourceRoot -and (Test-Path (Join-Path $SourceRoot "skills"))) {
          Get-ChildItem -Path (Join-Path $SourceRoot "skills") -Directory
        } else { @() }
        if ($Uninstall) {
          foreach ($name in @("chromatic-motion-frontend", "corporate-precision-frontend", "luxury-editorial-frontend", "thematic-realism-frontend", "kinetic-sport-frontend", "playful-animated-studio", "fintech-cashflow-dashboard", "sales-crm-solar", "ai-devops-command", "retail-pos-warm", "logistics-order-tracking", "interactive-software-sandbox", "client-brand-adapter")) {
            $p = Join-Path $skillsBase $name
            if (Test-Path $p) {
              if ($DryRun) { Write-Ok "(DryRun) Eliminar $p" }
              else { Remove-Item -Path $p -Recurse -Force; Write-Ok "Eliminado $p" }
            }
          }
          if (Test-Path $pluginDest) {
            if ($DryRun) { Write-Ok "(DryRun) Eliminar $pluginDest" }
            else { Remove-Item -Path $pluginDest -Recurse -Force; Write-Ok "Eliminado $pluginDest" }
          }
          Remove-ManagedBlock $claudeMd
        } else {
          foreach ($dir in $skillDirs) {
            Copy-DirClean $dir.FullName (Join-Path $skillsBase $dir.Name)
          }
          Copy-DirClean (Join-Path $SourceRoot "adapters\claude-code\.claude-plugin") (Join-Path $pluginDest ".claude-plugin")
          Copy-DirClean (Join-Path $SourceRoot "skills") (Join-Path $pluginDest "skills")
          Upsert-ManagedBlock $claudeMd (Join-Path $SourceRoot "adapters\claude-code\CLAUDE.snippet.md")
        }
      }

      "codex" {
        $skillsBase = Join-Path $HomeDir ".codex\skills"
        $agentsMd = Join-Path $ProjectDir "AGENTS.md"
        $skillDirs = if ($SourceRoot -and (Test-Path (Join-Path $SourceRoot "skills"))) {
          Get-ChildItem -Path (Join-Path $SourceRoot "skills") -Directory
        } else { @() }
        if ($Uninstall) {
          foreach ($name in @("chromatic-motion-frontend", "corporate-precision-frontend", "luxury-editorial-frontend", "thematic-realism-frontend", "kinetic-sport-frontend", "playful-animated-studio", "fintech-cashflow-dashboard", "sales-crm-solar", "ai-devops-command", "retail-pos-warm", "logistics-order-tracking", "interactive-software-sandbox", "client-brand-adapter")) {
            $p = Join-Path $skillsBase $name
            if (Test-Path $p) {
              if ($DryRun) { Write-Ok "(DryRun) Eliminar $p" }
              else { Remove-Item -Path $p -Recurse -Force; Write-Ok "Eliminado $p" }
            }
          }
          Remove-ManagedBlock $agentsMd
        } else {
          foreach ($dir in $skillDirs) {
            Copy-DirClean $dir.FullName (Join-Path $skillsBase $dir.Name)
          }
          Upsert-ManagedBlock $agentsMd (Join-Path $SourceRoot "adapters\codex\AGENTS.snippet.md")
        }
      }

      "cursor" {
        $cursorRule = Join-Path $ProjectDir ".cursor\rules\opendev-ui-studio.mdc"
        if ($Uninstall) {
          if (Test-Path $cursorRule) {
            if ($DryRun) { Write-Ok "(DryRun) Eliminar $cursorRule" }
            else { Remove-Item -Path $cursorRule -Force; Write-Ok "Eliminado $cursorRule" }
          } else { Write-Skip "Regla de Cursor no encontrada en $cursorRule" }
        } else {
          if ($DryRun) {
            Write-Ok "(DryRun) Instalar regla Cursor en $cursorRule"
          } else {
            $dir = Split-Path -Parent $cursorRule
            if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
            Copy-Item (Join-Path $SourceRoot "adapters\cursor\opendev-ui-studio.mdc") $cursorRule -Force
            Write-Ok "Cursor listo en $cursorRule"
          }
        }
      }

      "windsurf" {
        $windsurfFile = Join-Path $ProjectDir ".windsurfrules"
        if ($Uninstall) {
          Remove-ManagedBlock $windsurfFile
        } else {
          Upsert-ManagedBlock $windsurfFile (Join-Path $SourceRoot "adapters\windsurf\.windsurfrules")
        }
      }

      default {
        Write-Warn "Agente desconocido: '$agent'. Opciones: antigravity, claude-code, codex, cursor, windsurf, all, auto."
      }
    }
  }

  Write-Host ""
  Write-Info "Proceso finalizado. Prueba con: 'Diseña una landing interactiva estilo Chromatic Motion con Esfera 3D y verifícala en PC y móvil.'"
} finally {
  if ($TempRoot -and (Test-Path $TempRoot)) {
    Remove-Item -Path $TempRoot -Recurse -Force -ErrorAction SilentlyContinue
  }
}
