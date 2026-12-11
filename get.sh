#!/usr/bin/env bash
# ATYRO CLOUD theme for Pterodactyl 2.0: install a verified GitHub release.
# Usage: bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl [--activate]
# Optional environment: ATYRO_REPO=owner/repo, ATYRO_TAG=latest|v1.1.0,
# ATYRO_SHA256=<expected package hash>, ATYRO_BACKUP_DIR=<backup directory>.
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
command -v sha256sum >/dev/null || { echo "sha256sum is required to verify the release." >&2; exit 1; }
[ -f "$P/artisan" ] || { echo "Not a Pterodactyl directory: $P" >&2; exit 1; }
[ -f "$P/app/Console/Commands/Extensions/InstallCommand.php" ] || {
  echo "This Panel does not expose Pterodactyl 2.0's extension installer. ATYRO 2.x requires Panel 2.0+. Nothing changed." >&2
  exit 1
}

if [ "$TAG" = "latest" ]; then
  BASE="https://github.com/$REPO/releases/latest/download"
else
  BASE="https://github.com/$REPO/releases/download/$TAG"
fi
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
chmod 755 "$TMP"

PACKAGE="$TMP/atyro.pteroext"
echo "Downloading $BASE/atyro.pteroext"
curl --fail --location --silent --show-error "$BASE/atyro.pteroext" -o "$PACKAGE"

if [ -n "${ATYRO_SHA256:-}" ]; then
  [[ "$ATYRO_SHA256" =~ ^[A-Fa-f0-9]{64}$ ]] || { echo "ATYRO_SHA256 must contain 64 hexadecimal characters." >&2; exit 1; }
  echo "$ATYRO_SHA256  $PACKAGE" | sha256sum --check --status || { echo "Checksum mismatch. Aborting." >&2; exit 1; }
else
  curl --fail --location --silent --show-error "$BASE/SHA256SUMS" -o "$TMP/SHA256SUMS"
  grep -Eq '^[A-Fa-f0-9]{64}[[:space:]]+atyro\.pteroext$' "$TMP/SHA256SUMS" || {
    echo "The release SHA256SUMS file does not contain an ATYRO package checksum. Aborting." >&2
    exit 1
  }
  (cd "$TMP" && sha256sum --check SHA256SUMS)
fi

OWNER="$(stat -c '%U' "$P/artisan")"
run() {
  if [ "$(id -u)" = 0 ] && [ "$OWNER" != "root" ]; then
    command -v sudo >/dev/null || { echo "sudo is required to run Artisan as $OWNER." >&2; exit 1; }
    sudo -u "$OWNER" php "$P/artisan" "$@"
  else
    php "$P/artisan" "$@"
  fi
}

BACKUP_DIR="${ATYRO_BACKUP_DIR:-$P/storage/app/atyro-backups}"
mkdir -p "$BACKUP_DIR"
BACKUP="$BACKUP_DIR/atyro-$(date +%Y%m%d-%H%M%S).tar.gz"
echo "== Backing up existing extensions =="
if [ -d "$P/extensions" ]; then
  tar -czf "$BACKUP" -C "$P" extensions
  echo "Backup saved to: $BACKUP"
else
  echo "No extensions directory exists yet; no file backup was needed."
fi
run p:theme:list > "$TMP/themes-before.txt" 2>&1 || true
echo "Themes detected before install:"
cat "$TMP/themes-before.txt"

# The Panel's installer owns validation, atomic replacement, and extension state changes.
echo "== Installing ATYRO CLOUD =="
run p:extension:install "$PACKAGE" --enable --replace
if [ "$ACTIVATE" -eq 1 ]; then run p:theme:activate atyro; fi
run p:theme:list

echo "Done. Configure it at Admin > Themes > ATYRO CLOUD > Settings."
echo "To revert to classic: php artisan p:theme:reset && php artisan p:extension:remove atyro"
echo "Backup: $BACKUP"
