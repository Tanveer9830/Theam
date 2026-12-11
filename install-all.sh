#!/usr/bin/env bash
# One-command bootstrap: install Pterodactyl only when absent, then detect and install ATYRO.
# Panel installer: community-maintained (not the official Pterodactyl project).
# Usage: sudo bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/install-all.sh)
set -Eeuo pipefail

PANEL_DIR="\${PANEL_DIR:-/var/www/pterodactyl}"
ATYRO_REPO="\${ATYRO_REPO:-Tanveer9830/Theam}"
ATYRO_TAG="\${ATYRO_TAG:-latest}"
ACTIVATE=0
for argument in "$@"; do
    case "$argument" in
        --activate) ACTIVATE=1 ;;
        *) echo "Unknown option: $argument" >&2; exit 2 ;;
    esac
done

if [ "$(id -u)" -ne 0 ]; then
    echo "Run this bootstrap as root (sudo)." >&2
    exit 1
fi
for command in curl tar sha256sum php find; do
    command -v "$command" >/dev/null 2>&1 || { echo "Required command not found: $command" >&2; exit 1; }
done

if [ ! -f "$PANEL_DIR/artisan" ]; then
    if [ "$PANEL_DIR" != "/var/www/pterodactyl" ]; then
        echo "A fresh Panel install uses /var/www/pterodactyl. Set PANEL_DIR only when a Panel already exists there." >&2
        exit 1
    fi
    if [ -d "$PANEL_DIR" ] && [ -n "$(find "$PANEL_DIR" -mindepth 1 -maxdepth 1 -print -quit 2>/dev/null)" ]; then
        echo "Found a non-empty directory without artisan: $PANEL_DIR" >&2
        echo "Refusing to overwrite it. Move or back up that directory first." >&2
        exit 1
    fi

    echo "No Panel found at $PANEL_DIR. Starting the interactive community Panel installer."
    echo "Choose Panel installation (not Wings-only), select the Panel version, and finish all prompts."
    TEMP_INSTALLER="$(mktemp)"
    trap 'rm -f "$TEMP_INSTALLER"' EXIT
    curl --fail --location --silent --show-error https://pterodactyl-installer.se -o "$TEMP_INSTALLER"
    bash "$TEMP_INSTALLER"
    rm -f "$TEMP_INSTALLER"
    trap - EXIT
fi

[ -f "$PANEL_DIR/artisan" ] || {
    echo "Panel installation did not create $PANEL_DIR/artisan. No theme was installed." >&2
    exit 1
}

TEMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TEMP_DIR"' EXIT

if [ -f "$PANEL_DIR/app/Console/Commands/Extensions/InstallCommand.php" ]; then
    echo "Detected Pterodactyl 2.x. Installing the ATYRO extension package."
    curl --fail --location --silent --show-error "https://raw.githubusercontent.com/$ATYRO_REPO/main/get.sh" -o "$TEMP_DIR/get.sh"
    if [ "$ACTIVATE" -eq 1 ]; then
        bash "$TEMP_DIR/get.sh" "$PANEL_DIR" --activate
    else
        bash "$TEMP_DIR/get.sh" "$PANEL_DIR"
    fi
elif [ -f "$PANEL_DIR/resources/views/templates/wrapper.blade.php" ] && [ -f "$PANEL_DIR/resources/views/layouts/admin.blade.php" ]; then
    echo "Detected Pterodactyl 1.x. Downloading the versioned ATYRO legacy adapter."
    if [ "$ATYRO_TAG" = "latest" ]; then
        BASE="https://github.com/$ATYRO_REPO/releases/latest/download"
    else
        BASE="https://github.com/$ATYRO_REPO/releases/download/$ATYRO_TAG"
    fi

    curl --fail --location --silent --show-error --retry 2 "$BASE/atyro-legacy-v1.tar.gz" -o "$TEMP_DIR/atyro-legacy-v1.tar.gz"
    curl --fail --location --silent --show-error --retry 2 "$BASE/SHA256SUMS" -o "$TEMP_DIR/SHA256SUMS"
    grep -E '^[A-Fa-f0-9]{64}[[:space:]]+atyro-legacy-v1\.tar\.gz$' "$TEMP_DIR/SHA256SUMS" > "$TEMP_DIR/legacy.sha256" || {
        echo "Release checksum manifest does not contain the legacy adapter archive. Refusing to install." >&2
        exit 1
    }
    (cd "$TEMP_DIR" && sha256sum --check --strict legacy.sha256)
    tar -tzf "$TEMP_DIR/atyro-legacy-v1.tar.gz" >/dev/null
    tar -xzf "$TEMP_DIR/atyro-legacy-v1.tar.gz" -C "$TEMP_DIR"
    bash "$TEMP_DIR/legacy-v1/install.sh" "$PANEL_DIR"
else
    echo "Unrecognized Panel layout. No theme files were changed." >&2
    exit 1
fi

echo "Pterodactyl + ATYRO bootstrap finished. Theme watermark: Made by Tanveer."
