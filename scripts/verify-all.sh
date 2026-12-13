#!/usr/bin/env bash
# Runs every check that works without a panel (manifest + CSS cross-checks), then the full
# typecheck/test/build when dependencies are installed.  Usage: ./scripts/verify-all.sh
set -euo pipefail
cd "$(dirname "$0")/.."
for file in install.sh install-all.sh get.sh update.sh scripts/*.sh legacy-v1/*.sh; do bash -n "$file"; done
node scripts/verify-manifest.mjs
node scripts/verify-css.mjs
node --check preview/preview.js
node --check extensions/atyro-installer/vite.config.mjs
node -e "const m=JSON.parse(require('node:fs').readFileSync('extensions/atyro-installer/extension.json','utf8')); if(m.id!=='atyro-installer'||m.ui?.entry!=='dist/client.js') process.exit(1)"
if [ -d node_modules/@pterodactyl/sdk ]; then
  npm run typecheck && npm test && npm run build
else
  echo "Dependencies not installed: skipped typecheck, tests and build (they run in CI and in install-local.sh)."
fi
