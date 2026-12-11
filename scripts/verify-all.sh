#!/usr/bin/env bash
# Runs every check that works without a panel (manifest + CSS cross-checks), then the full
# typecheck/test/build when dependencies are installed.  Usage: ./scripts/verify-all.sh
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/verify-manifest.mjs
node scripts/verify-css.mjs
if [ -d node_modules/@pterodactyl/sdk ]; then
  npm run typecheck && npm test && npm run build
else
  echo "Dependencies not installed: skipped typecheck, tests and build (they run in CI and in install-local.sh)."
fi
