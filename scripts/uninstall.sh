#!/usr/bin/env bash
# Usage: ./scripts/uninstall.sh /var/www/pterodactyl
set -euo pipefail
P="${1:?Usage: uninstall.sh <panel-dir>}"
OWNER="$(stat -c '%U' "$P/artisan")"
run() { if [ "$(id -u)" = 0 ] && [ "$OWNER" != "root" ]; then sudo -u "$OWNER" php "$P/artisan" "$@"; else php "$P/artisan" "$@"; fi; }
run p:theme:reset || true
run p:extension:remove atyro
echo "ATYRO removed; the panel is back on the classic theme."
