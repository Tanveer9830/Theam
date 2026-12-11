#!/usr/bin/env bash
# Build and install from source into a Pterodactyl 2.0 development checkout.
# Usage: ./scripts/install-local.sh /path/to/pterodactyl-panel
set -Eeuo pipefail

P="${1:?Usage: install-local.sh <panel-dir>}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
P="$(cd "$P" && pwd)"
TARGET="$P/extensions/atyro"
STAMP="$(date +%Y%m%d-%H%M%S)"
STAGE="$P/extensions/.atyro-stage-$STAMP-$$"
BACKUP="$P/extensions/.atyro-backup-$STAMP-$$"
SWAPPED=0

[ -f "$P/artisan" ] || { echo "Not a Pterodactyl Panel directory: $P" >&2; exit 1; }
[ -d "$P/packages/sdk" ] || { echo "This Panel checkout has no packages/sdk. Use get.sh with a published .pteroext release instead." >&2; exit 1; }
command -v node >/dev/null || { echo "Node.js 22.12+ is required." >&2; exit 1; }
NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
NODE_MINOR="$(node -p 'Number(process.versions.node.split(".")[1])')"
if (( NODE_MAJOR < 22 || (NODE_MAJOR == 22 && NODE_MINOR < 12) )); then
  echo "Node.js 22.12+ is required; found $(node --version)." >&2
  exit 1
fi
for tool in tsc vitest vite; do
  [ -x "$P/node_modules/.bin/$tool" ] || {
    echo "The Panel frontend dependencies are missing ($tool not found). Run 'cd $P && npm ci && npm run sdk:testing' first." >&2
    exit 1
  }
done

mkdir -p "$P/extensions"
cleanup() {
  local status=$?
  if (( status != 0 )) && (( SWAPPED == 1 )); then
    echo "Install failed; restoring the previous ATYRO extension." >&2
    rm -rf "$TARGET"
    if [ -d "$BACKUP" ]; then mv "$BACKUP" "$TARGET"; fi
  fi
  rm -rf "$STAGE"
  if (( status == 0 )); then rm -rf "$BACKUP"; fi
  exit "$status"
}
trap cleanup EXIT

# Stage only source files and link the SDK; use dependencies already installed by the Panel root.
mkdir -p "$STAGE/node_modules/@pterodactyl"
cp -a "$HERE/." "$STAGE/"
rm -rf "$STAGE/.git" "$STAGE/node_modules" "$STAGE/dist"
mkdir -p "$STAGE/node_modules/@pterodactyl"
ln -s "$P/packages/sdk" "$STAGE/node_modules/@pterodactyl/sdk"

cd "$STAGE"
npm run verify
npm run types
npm run typecheck
npm test
npm run build
php ../../artisan p:extension:doctor .

# Preserve the old source until the new source has passed every local check.
if [ -d "$TARGET" ]; then
  mv "$TARGET" "$BACKUP"
  SWAPPED=1
fi
mv "$STAGE" "$TARGET"
SWAPPED=1
cd "$TARGET"
php ../../artisan p:extension:dev . --enable
SWAPPED=0
rm -rf "$BACKUP"
trap - EXIT

echo "ATYRO CLOUD was built, checked, and published to this development Panel."
echo "Preview privately at Admin > Themes > Preview for me. Activate globally with: php artisan p:theme:activate atyro"
