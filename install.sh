#!/usr/bin/env bash
# ATYRO CLOUD entry point. Installs Pterodactyl if missing, then ATYRO.
# Usage: sudo bash install.sh [--activate]
set -Eeuo pipefail
REPO="${ATYRO_REPO:-Tanveer9830/Theam}"
BRANCH="${ATYRO_BRANCH:-main}"
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" 2>/dev/null && pwd || true)"
if [[ -n "$SCRIPT_DIR" && -f "$SCRIPT_DIR/install-all.sh" ]]; then
  exec bash "$SCRIPT_DIR/install-all.sh" "$@"
fi
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
URL="https://raw.githubusercontent.com/$REPO/$BRANCH/install-all.sh"
curl --fail --location --silent --show-error --retry 2 "$URL" -o "$TMP/install-all.sh"
bash "$TMP/install-all.sh" "$@"
