#!/usr/bin/env bash
# ATYRO CLOUD theme for Pterodactyl 2.0: install a verified GitHub release.
# Usage: bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl [--activate]
set -Eeuo pipefail

REPO="${ATYRO_REPO:-Tanveer9830/Theam}"
TAG="${ATYRO_TAG:-latest}"
P="${1:-/var/www/pterodactyl}"
[ "$#" -eq 0 ] || shift
ACTIVATE=0
for arg in "$@"; do [ "$arg" = "--activate" ] && ACTIVATE=1; done

[[ "$REPO" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || { echo "Invalid ATYRO_REPO: $REPO" >&2; exit 1; }
command -v curl >/dev/null || { echo "curl is required." >&2; exit 1; }
command -v php >/dev/null || { echo "PHP CLI is required." >&2; exit 1; }
command -v sha256sum >/dev/null || { echo "sha256sum is required." >&2; exit 1; }
[ -f "$P/artisan" ] || { echo "Not a Pterodactyl directory: $P" >&2; exit 1; }
[ -f "$P/app/Console/Commands/Extensions/InstallCommand.php" ] || {
  echo "ATYRO 2.x requires Pterodactyl Panel 2.0+. Nothing changed." >&2
  exit 1
}

if [ "$TAG" = "latest" ]; then BASE="https://github.com/$REPO/releases/latest/download"; else BASE="https://github.com/$REPO/releases/download/$TAG"; fi
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT; chmod 755 "$TMP"
PACKAGE="$TMP/atyro.pteroext"
echo "Downloading $BASE/atyro.pteroext"
if ! curl --fail --location --silent --show-error "$BASE/atyro.pteroext" -o "$PACKAGE"; then
  echo "No packaged ATYRO release is published yet. Check the repository Releases page; no Panel files were changed." >&2
  exit 1
fi
if [ -n "${ATYRO_SHA256:-}" ]; then
  [[ "$ATYRO_SHA256" =~ ^[A-Fa-f0-9]{64}$ ]] || { echo "ATYRO_SHA256 must be 64 hexadecimal characters." >&2; exit 1; }
  echo "$ATYRO_SHA256  $PACKAGE" | sha256sum --check --status || { echo "Checksum mismatch. Aborting." >&2; exit 1; }
else
  curl --fail --location --silent --show-error "$BASE/SHA256SUMS" -o "$TMP/SHA256SUMS"
  grep -Eq '^[A-Fa-f0-9]{64}[[:space:]]+atyro\.pteroext$' "$TMP/SHA256SUMS" || { echo "Release checksum file is invalid. Aborting." >&2; exit 1; }
  (cd "$TMP" && sha256sum --check SHA256SUMS)
fi
OWNER="$(stat -c '%U' "$P/artisan")"
run() {
  if [ "$(id -u)" = 0 ] && [ "$OWNER" != root ]; then
    command -v sudo >/dev/null || { echo "sudo is required to run Artisan as $OWNER." >&2; exit 1; }
    sudo -u "$OWNER" php "$P/artisan" "$@"
  else php "$P/artisan" "$@"; fi
}
BACKUP_DIR="${ATYRO_BACKUP_DIR:-$P/storage/app/atyro-backups}"
mkdir -p "$BACKUP_DIR"
BACKUP="$BACKUP_DIR/atyro-$(date +%Y%m%d-%H%M%S).tar.gz"
if [ -d "$P/extensions" ]; then tar -czf "$BACKUP" -C "$P" extensions; echo "Backup: $BACKUP"; fi
run p:extension:install "$PACKAGE" --enable --replace
if [ "$ACTIVATE" -eq 1 ]; then run p:theme:activate atyro; fi
run p:theme:list
echo "ATYRO CLOUD installed. Configure it at Admin > Themes > ATYRO CLOUD > Settings."
