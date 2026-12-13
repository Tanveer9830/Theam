#!/usr/bin/env bash
# Interactive, version-checked ATYRO installer for an existing Pterodactyl Panel.
# Usage: sudo bash install.sh [--panel-dir PATH] [--activate]
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
[[ -f "$SCRIPT_DIR/scripts/installer-ui.sh" && -f "$SCRIPT_DIR/scripts/panel-compat.sh" ]] || {
  echo "The ATYRO installer bundle is incomplete. Download and verify the full release bundle first." >&2
  exit 1
}
source "$SCRIPT_DIR/scripts/installer-ui.sh"
source "$SCRIPT_DIR/scripts/panel-compat.sh"

[[ "${ATYRO_BRAND_SHOWN:-0}" == 1 ]] || atyro_brand
PANEL_DIR="${PANEL_DIR:-/var/www/pterodactyl}"
NON_INTERACTIVE=0
YES=0
ACTIVATE=0

usage() {
  cat <<'EOF'
Usage: sudo bash install.sh [options]

Options:
  --panel-dir PATH       Installed Panel directory (default: /var/www/pterodactyl)
  --activate             Activate ATYRO globally after installation (Pterodactyl 2.0.0 only)
  --non-interactive      Detect the Panel and skip menus
  --yes                  Confirm installation when used with --non-interactive
  -h, --help             Show this help
EOF
}

while [[ "$#" -gt 0 ]]; do
  case "$1" in
    --panel-dir)
      [[ "$#" -ge 2 ]] || { echo "--panel-dir requires a path." >&2; exit 2; }
      PANEL_DIR="$2"
      shift 2
      ;;
    --activate) ACTIVATE=1; shift ;;
    --non-interactive) NON_INTERACTIVE=1; shift ;;
    --yes) YES=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
done

if [[ "$NON_INTERACTIVE" -eq 0 ]]; then
  if ! atyro_select_menu "ATYRO CLOUD INSTALLER" \
      "Install ATYRO CLOUD Theme" \
      "Exit Installer"; then
    echo "Installer cancelled. No files were changed."
    exit 0
  fi
  if [[ "$ATYRO_SELECTED" -eq 1 ]]; then
    echo "Installer closed. No files were changed."
    exit 0
  fi
fi

if [[ "$NON_INTERACTIVE" -eq 0 && ! -f "$PANEL_DIR/artisan" ]]; then
  printf 'Panel directory [%s]: ' "$PANEL_DIR"
  read -r entered_path || { echo "Installer cancelled."; exit 0; }
  [[ -n "$entered_path" ]] && PANEL_DIR="$entered_path"
fi

PANEL_DIR="$(cd -- "$PANEL_DIR" 2>/dev/null && pwd)" || {
  echo "Panel directory does not exist: $PANEL_DIR" >&2
  echo "Install Pterodactyl first. The ATYRO installer does not fetch or run a separate Panel installer." >&2
  exit 1
}
compatibility="$(atyro_detect_panel "$PANEL_DIR")" || exit 1
read -r PANEL_VERSION PACKAGE_FAMILY <<<"${compatibility//$'\t'/ }"

if [[ "$NON_INTERACTIVE" -eq 0 ]]; then
  printf '\nDetected Pterodactyl %s. Select the matching verified package.\n' "$PANEL_VERSION"
  if ! atyro_select_menu "SELECT PANEL VERSION" \
      "Pterodactyl 1.x — legacy adapter (verified: 1.11.11, 1.15.3)" \
      "Pterodactyl 2.x — native extension (verified: 2.0.0)"; then
    echo "Version selection cancelled. No files were changed."
    exit 0
  fi
  if [[ "$PACKAGE_FAMILY" == legacy-v1 && "$ATYRO_SELECTED" -ne 0 ]] || \
     [[ "$PACKAGE_FAMILY" == native-v2 && "$ATYRO_SELECTED" -ne 1 ]]; then
    echo "Selected package does not match detected Panel $PANEL_VERSION. No files were changed." >&2
    exit 1
  fi
fi

if [[ "$ACTIVATE" -eq 1 && "$PACKAGE_FAMILY" != native-v2 ]]; then
  echo "--activate applies only to the native Pterodactyl 2.0.0 theme. The legacy adapter is applied directly." >&2
  exit 2
fi

package_label="ATYRO CLOUD ${PACKAGE_FAMILY}"
backup_label="$PANEL_DIR/storage/app/atyro-backups (enabled)"
if [[ "$NON_INTERACTIVE" -eq 0 ]]; then
  if ! atyro_confirm_summary "$PANEL_VERSION" "$package_label" "$backup_label"; then
    echo "Installation cancelled. No files were changed."
    exit 0
  fi
elif [[ "$YES" -ne 1 ]]; then
  echo "Non-interactive installation requires both --non-interactive and --yes." >&2
  exit 2
fi

echo "Installing ATYRO CLOUD for Panel $PANEL_VERSION."
if [[ "$PACKAGE_FAMILY" == native-v2 ]]; then
  args=("$PANEL_DIR" --yes)
  [[ "$ACTIVATE" -eq 1 ]] && args+=(--activate)
  ATYRO_BRAND_SHOWN=1 ATYRO_CONFIRMED=1 bash "$SCRIPT_DIR/get.sh" "${args[@]}"
else
  ATYRO_CONFIRMED=1 bash "$SCRIPT_DIR/legacy-v1/install.sh" "$PANEL_DIR"
fi
echo "Installation completed. Watermark: MADE BY TANVEER."
