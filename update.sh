#!/usr/bin/env bash
# Reinstall/update the ATYRO package in an existing Panel using the local release bundle.
# Usage: sudo bash update.sh [panel-directory]
set -Eeuo pipefail
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" 2>/dev/null && pwd || true)"
if [[ -z "$SCRIPT_DIR" || ! -f "$SCRIPT_DIR/install-all.sh" || ! -f "$SCRIPT_DIR/scripts/installer-ui.sh" ]]; then
  printf '%s\n' 'The local ATYRO release bundle is required.' 'Download the bundle, verify SHA256SUMS, then run update.sh from the extracted folder.' >&2
  exit 1
fi
PANEL_DIR="${1:-${PANEL_DIR:-/var/www/pterodactyl}}"
shift || true
if [[ "$#" -gt 0 ]]; then
  printf 'Unknown option: %s\n' "$1" >&2
  exit 2
fi
exec bash "$SCRIPT_DIR/install-all.sh" --panel-dir "$PANEL_DIR"
