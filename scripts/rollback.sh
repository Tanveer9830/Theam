#!/usr/bin/env bash
# Restore the extensions snapshot created by get.sh without deleting the whole extensions directory.
# Usage: ./scripts/rollback.sh /var/www/pterodactyl /path/to/atyro-backup.tar.gz
set -Eeuo pipefail
P="${1:?Usage: rollback.sh <panel-dir> <backup.tar.gz>}"
B="${2:?Pass the backup archive printed by get.sh as the second argument.}"
[ -f "$P/artisan" ] || { echo "Not a Pterodactyl directory: $P" >&2; exit 1; }
[ -f "$B" ] || { echo "Backup archive not found: $B" >&2; exit 1; }
tar -tzf "$B" >/dev/null
OWNER="$(stat -c '%U' "$P/artisan")"
run() {
  if [ "$(id -u)" = 0 ] && [ "$OWNER" != "root" ]; then
    command -v sudo >/dev/null || { echo "sudo is required to run Artisan as $OWNER." >&2; exit 1; }
    sudo -u "$OWNER" php "$P/artisan" "$@"
  else
    php "$P/artisan" "$@"
  fi
}

# Restore panel presentation before changing files. Keep extensions not present in the snapshot.
run p:theme:reset || true
mkdir -p "$P/extensions"
rm -rf "$P/extensions/atyro"
tar -xzf "$B" -C "$P"
echo "Restored the extension snapshot from: $B"
echo "Check enabled extensions with: php artisan p:extension:list"
