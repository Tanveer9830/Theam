#!/usr/bin/env bash
# Remove the ATYRO extension without resetting another active Panel theme.
# Usage: sudo bash scripts/uninstall.sh /var/www/pterodactyl
set -Eeuo pipefail

P="${1:-/var/www/pterodactyl}"
[[ -f "$P/artisan" ]] || { echo "Not a Pterodactyl Panel directory: $P" >&2; exit 1; }
P="$(cd -- "$P" && pwd)"
command -v php >/dev/null || { echo "PHP is required." >&2; exit 1; }

OWNER="$(stat -c '%U' "$P/artisan")"
run() {
  if [[ "$(id -u)" -eq 0 && "$OWNER" != root ]]; then
    command -v sudo >/dev/null || { echo "sudo is required to run Artisan as $OWNER." >&2; return 1; }
    sudo -u "$OWNER" php "$P/artisan" "$@"
  else
    php "$P/artisan" "$@"
  fi
}

BEFORE_LIST="$(run p:extension:list)" || { echo "Could not inspect installed extensions." >&2; exit 1; }
if ! printf '%s\n' "$BEFORE_LIST" | grep -Eq '^\|[[:space:]]*atyro[[:space:]]*\|'; then
  echo "ATYRO is not installed. No files were changed."
  exit 0
fi

if ! run p:extension:remove atyro; then
  echo "ATYRO could not be removed. If it is the active theme, switch to another theme in Admin > Themes and retry." >&2
  echo "No other global theme was reset." >&2
  exit 1
fi

AFTER_LIST="$(run p:extension:list)" || { echo "Removal ran, but the final status could not be checked." >&2; exit 1; }
if printf '%s\n' "$AFTER_LIST" | grep -Eq '^\|[[:space:]]*atyro[[:space:]]*\|'; then
  echo "Removal verification failed: ATYRO is still listed." >&2
  exit 1
fi

echo "ATYRO CLOUD removed. Other Panel extensions and the global theme selection were left untouched."
