#!/usr/bin/env bash
# Update ATYRO theme in an existing Pterodactyl Panel without reinstalling Panel.
# Usage: sudo bash update.sh [panel-directory]
set -Eeuo pipefail
REPO="${ATYRO_REPO:-Tanveer9830/Theam}"
TAG="${ATYRO_TAG:-latest}"
PANEL_DIR="${1:-${PANEL_DIR:-/var/www/pterodactyl}}"
[[ "$REPO" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || { echo "Invalid ATYRO_REPO." >&2; exit 2; }
[[ "$(id -u)" -eq 0 ]] || { echo "Run as root: sudo bash update.sh" >&2; exit 1; }
[[ -f "$PANEL_DIR/artisan" ]] || { echo "Panel not found at $PANEL_DIR. Install Pterodactyl first." >&2; exit 1; }
for cmd in curl php tar sha256sum grep; do command -v "$cmd" >/dev/null || { echo "Missing required command: $cmd" >&2; exit 1; }; done
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
if [[ -f "$PANEL_DIR/app/Console/Commands/Extensions/InstallCommand.php" ]]; then
  echo "Detected Pterodactyl 2.x; updating the ATYRO extension."
  curl --fail --location --silent --show-error "https://raw.githubusercontent.com/$REPO/main/get.sh" -o "$TMP/get.sh"
  bash "$TMP/get.sh" "$PANEL_DIR"
elif [[ -f "$PANEL_DIR/resources/views/templates/wrapper.blade.php" && -f "$PANEL_DIR/resources/views/layouts/admin.blade.php" ]]; then
  echo "Detected Pterodactyl 1.x; updating the legacy ATYRO adapter."
  if [[ "$TAG" == "latest" ]]; then BASE="https://github.com/$REPO/releases/latest/download"; else BASE="https://github.com/$REPO/releases/download/$TAG"; fi
  curl --fail --location --silent --show-error --retry 2 "$BASE/atyro-legacy-v1.tar.gz" -o "$TMP/atyro-legacy-v1.tar.gz"
  curl --fail --location --silent --show-error --retry 2 "$BASE/SHA256SUMS" -o "$TMP/SHA256SUMS"
  grep -E '^[A-Fa-f0-9]{64}[[:space:]]+atyro-legacy-v1\.tar\.gz$' "$TMP/SHA256SUMS" > "$TMP/legacy.sha256" || { echo "Release checksum missing; refusing update." >&2; exit 1; }
  (cd "$TMP" && sha256sum --check --strict legacy.sha256)
  tar -tzf "$TMP/atyro-legacy-v1.tar.gz" >/dev/null
  tar -xzf "$TMP/atyro-legacy-v1.tar.gz" -C "$TMP"
  bash "$TMP/legacy-v1/install.sh" "$PANEL_DIR"
else
  echo "Unrecognized Panel version/layout; no files changed." >&2
  exit 1
fi
echo "ATYRO update completed. Existing Panel installation was not reinstalled."
