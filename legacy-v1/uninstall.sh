#!/usr/bin/env bash
# Restore original Panel 1.x templates/assets from the installer backup.
# Usage: sudo bash uninstall.sh /var/www/pterodactyl
set -Eeuo pipefail
PANEL_DIR="${1:-/var/www/pterodactyl}"
PANEL_DIR="$(cd -- "$PANEL_DIR" 2>/dev/null && pwd)" || { echo "Panel directory not found." >&2; exit 1; }
STATE="$PANEL_DIR/storage/app/atyro-legacy-v1.state"
[ -f "$STATE" ] || { echo "No ATYRO legacy install state found in $PANEL_DIR." >&2; exit 1; }
BACKUP_DIR="$(cat "$STATE")"
case "$BACKUP_DIR" in
    "$PANEL_DIR"/storage/app/atyro-legacy-backups/*) ;;
    *) echo "ATYRO state points outside its managed backup directory; refusing to restore." >&2; exit 1 ;;
esac
[ -d "$BACKUP_DIR" ] || { echo "ATYRO backup directory is missing: $BACKUP_DIR" >&2; exit 1; }
[ -s "$BACKUP_DIR/resources/views/templates/wrapper.blade.php" ] || { echo "Client template backup is missing." >&2; exit 1; }
[ -s "$BACKUP_DIR/resources/views/layouts/admin.blade.php" ] || { echo "Admin template backup is missing." >&2; exit 1; }
if [ -f "$BACKUP_DIR/previous-asset-existed" ] && [ ! -s "$BACKUP_DIR/public/atyro/legacy-v1.css" ]; then
    echo "Previous stylesheet backup is missing." >&2
    exit 1
fi

cp -a "$BACKUP_DIR/resources/views/templates/wrapper.blade.php" "$PANEL_DIR/resources/views/templates/wrapper.blade.php"
cp -a "$BACKUP_DIR/resources/views/layouts/admin.blade.php" "$PANEL_DIR/resources/views/layouts/admin.blade.php"
ASSET="$PANEL_DIR/public/atyro/legacy-v1.css"
if [ -f "$BACKUP_DIR/previous-asset-existed" ]; then
    cp -a "$BACKUP_DIR/public/atyro/legacy-v1.css" "$ASSET"
else
    rm -f "$ASSET"
    rmdir "$PANEL_DIR/public/atyro" 2>/dev/null || true
fi
rm -f "$STATE"
if [ -f "$PANEL_DIR/vendor/autoload.php" ]; then
    php "$PANEL_DIR/artisan" view:clear >/dev/null || true
fi
echo "ATYRO CLOUD legacy theme removed; original Panel templates restored."
echo "Backup retained at: $BACKUP_DIR"
