#!/usr/bin/env bash
# ATYRO CLOUD legacy installer for verified Pterodactyl Panel 1.11.11 and 1.12.3.
# Usage: sudo bash install.sh /var/www/pterodactyl
set -Eeuo pipefail
printf '%s\n' '  /\_/\\' ' / ATYRO \\' '/ CLOUD   \' '────────────' '' 'ATYRO CLOUD' 'MADE BY TANVEER'

PANEL_DIR="${1:-/var/www/pterodactyl}"
DRY_RUN=0
shift || true
for argument in "$@"; do
    case "$argument" in
        --dry-run) DRY_RUN=1 ;;
        *) echo "Unknown option: $argument" >&2; exit 2 ;;
    esac
done

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PANEL_DIR="$(cd -- "$PANEL_DIR" 2>/dev/null && pwd)" || {
    echo "Panel directory does not exist. Pass the installed Panel path." >&2
    exit 1
}

for command in php cp install grep date sed; do
    command -v "$command" >/dev/null 2>&1 || { echo "Required command not found: $command" >&2; exit 1; }
done

[ -f "$PANEL_DIR/artisan" ] || { echo "Not a Pterodactyl Panel directory: $PANEL_DIR" >&2; exit 1; }
[ -f "$PANEL_DIR/resources/views/templates/wrapper.blade.php" ] || {
    echo "This does not look like a Pterodactyl 1.x Panel (client wrapper missing)." >&2
    exit 1
}
[ -f "$PANEL_DIR/resources/views/layouts/admin.blade.php" ] || {
    echo "This does not look like a supported Pterodactyl 1.x Panel (admin layout missing)." >&2
    exit 1
}
if [ -f "$PANEL_DIR/app/Console/Commands/Extensions/InstallCommand.php" ]; then
    echo "Pterodactyl 2.x detected. Use the 2.x extension installer instead." >&2
    exit 1
fi

PANEL_VERSION="$(sed -nE '/^## v[0-9]+\.[0-9]+\.[0-9]+$/ { s/^## v//; p; q; }' "$PANEL_DIR/CHANGELOG.md" 2>/dev/null || true)"
case "$PANEL_VERSION" in
    1.11.11|1.12.3) ;;
    *)
    echo "Unsupported or unknown Panel version: ${PANEL_VERSION:-unknown}." >&2
    echo "Verified legacy targets are 1.11.11 and 1.12.3. No files were changed." >&2
    exit 1
    ;;
esac

CSS_SOURCE="$SCRIPT_DIR/atyro.css"
PATCHER="$SCRIPT_DIR/patch-views.php"
[ -s "$CSS_SOURCE" ] || { echo "ATYRO legacy stylesheet is missing: $CSS_SOURCE" >&2; exit 1; }
[ -s "$PATCHER" ] || { echo "ATYRO Blade patcher is missing: $PATCHER" >&2; exit 1; }

WRAPPER="$PANEL_DIR/resources/views/templates/wrapper.blade.php"
ADMIN="$PANEL_DIR/resources/views/layouts/admin.blade.php"
ASSET_DIR="$PANEL_DIR/public/atyro"
ASSET="$ASSET_DIR/legacy-v1.css"
STATE="$PANEL_DIR/storage/app/atyro-legacy-v1.state"
MARKER='ATYRO CLOUD legacy theme stylesheet; managed by Tanveer installer'

if [ "$DRY_RUN" -eq 1 ]; then
    echo "Dry run successful."
    echo "Panel version: $PANEL_VERSION"
    echo "Client template: $WRAPPER"
    echo "Admin template: $ADMIN"
    echo "Stylesheet destination: $ASSET"
    exit 0
fi

if [ "${ATYRO_CONFIRMED:-0}" != 1 ]; then
    printf '\nINSTALLATION SUMMARY\nProduct: ATYRO CLOUD\nCreator: TANVEER\nPanel version: %s\nTheme package: legacy-v1\nBackup: enabled\n' "$PANEL_VERSION"
    if [ -t 0 ]; then
        printf 'Press Enter to install, or Escape to cancel. '
        IFS= read -r -s -n 1 confirmation || confirmation=''
        printf '\n'
        if [ -n "$confirmation" ] && [ "$confirmation" != $'\n' ] && [ "$confirmation" != $'\r' ]; then
            echo "Installation cancelled. No Panel files were changed."
            exit 0
        fi
    elif [ "${ATYRO_YES:-0}" != 1 ]; then
        echo "Non-interactive installation requires ATYRO_YES=1 after reviewing the summary." >&2
        exit 2
    fi
fi

mkdir -p "$PANEL_DIR/storage/app" "$ASSET_DIR"
if [ -f "$STATE" ]; then
    if grep -q "$MARKER" "$WRAPPER" && grep -q "$MARKER" "$ADMIN"; then
        install -m 0644 "$CSS_SOURCE" "$ASSET"
        echo "Updated ATYRO CLOUD legacy stylesheet for Panel $PANEL_VERSION."
        echo "Watermark: Made by Tanveer."
        exit 0
    fi
    echo "An ATYRO install state exists but the Blade templates do not match it." >&2
    echo "Run legacy-v1/uninstall.sh before attempting recovery or reinstall." >&2
    exit 1
fi

if grep -q "$MARKER" "$WRAPPER" || grep -q "$MARKER" "$ADMIN"; then
    echo "ATYRO markers exist without a backup state file; refusing to overwrite unknown changes." >&2
    exit 1
fi

BACKUP_ROOT="$PANEL_DIR/storage/app/atyro-legacy-backups"
BACKUP_DIR="$BACKUP_ROOT/$(date +%Y%m%d-%H%M%S)-$$"
mkdir -p "$BACKUP_DIR/resources/views/templates" "$BACKUP_DIR/resources/views/layouts" "$BACKUP_DIR/public/atyro"
cp -a "$WRAPPER" "$BACKUP_DIR/resources/views/templates/wrapper.blade.php"
cp -a "$ADMIN" "$BACKUP_DIR/resources/views/layouts/admin.blade.php"
if [ -f "$ASSET" ]; then
    cp -a "$ASSET" "$BACKUP_DIR/public/atyro/legacy-v1.css"
    : > "$BACKUP_DIR/previous-asset-existed"
fi

restore_on_error() {
    status=$?
    if [ "$status" -ne 0 ]; then
        cp -a "$BACKUP_DIR/resources/views/templates/wrapper.blade.php" "$WRAPPER" 2>/dev/null || true
        cp -a "$BACKUP_DIR/resources/views/layouts/admin.blade.php" "$ADMIN" 2>/dev/null || true
        if [ -f "$BACKUP_DIR/previous-asset-existed" ]; then
            cp -a "$BACKUP_DIR/public/atyro/legacy-v1.css" "$ASSET" 2>/dev/null || true
        else
            rm -f "$ASSET"
        fi
        rm -f "$STATE"
        echo "Install failed. Original templates/assets were restored." >&2
    fi
    exit "$status"
}
trap restore_on_error EXIT

install -m 0644 "$CSS_SOURCE" "$ASSET"
php "$PATCHER" "$WRAPPER" "$ADMIN"
if ! grep -Fq "$MARKER" "$WRAPPER" || ! grep -Fq "$MARKER" "$ADMIN" || [ ! -s "$ASSET" ]; then
    echo "Post-install verification failed; restoring the original templates and asset." >&2
    false
fi
printf '%s\n' "$BACKUP_DIR" > "$STATE"
chmod 0600 "$STATE"
if [ -f "$PANEL_DIR/vendor/autoload.php" ]; then
    php "$PANEL_DIR/artisan" view:clear >/dev/null
fi
trap - EXIT

echo "ATYRO CLOUD legacy theme installed for Pterodactyl $PANEL_VERSION."
echo "Both client and AdminLTE layouts now use the ATYRO black/crimson design."
echo "Watermark: Made by Tanveer."
echo "Backup: $BACKUP_DIR"
echo "To uninstall: sudo bash $SCRIPT_DIR/uninstall.sh $PANEL_DIR"
