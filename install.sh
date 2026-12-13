#!/usr/bin/env bash
# Local entry point for the verified ATYRO installer release bundle.
# Do not stream this file to Bash: it requires the companion scripts in the bundle.
set -Eeuo pipefail
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" 2>/dev/null && pwd || true)"
if [[ -n "$SCRIPT_DIR" && -f "$SCRIPT_DIR/scripts/installer-ui.sh" ]]; then
  source "$SCRIPT_DIR/scripts/installer-ui.sh"
  atyro_brand
else
  printf '%s\n' '  /\_/\\' ' / ATYRO \\' '/ CLOUD   \' '────────────' '' 'ATYRO CLOUD' 'MADE BY TANVEER'
fi

if [[ -z "$SCRIPT_DIR" || ! -f "$SCRIPT_DIR/install-all.sh" ]]; then
  echo "The installer bundle is incomplete. Download the release archive, verify its checksum, then run install.sh from the extracted folder." >&2
  exit 1
fi

ATYRO_BRAND_SHOWN=1 exec bash "$SCRIPT_DIR/install-all.sh" "$@"
