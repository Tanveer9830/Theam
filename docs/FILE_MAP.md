# File map

- `src/`: Pterodactyl 2.x theme extension source.
- `legacy-v1/`: reversible CSS/Blade adapter for the two CI-verified Pterodactyl 1.x releases.
- `preview/`: standalone client/admin visual preview with explicitly labelled sample data.
- `extensions/atyro-installer/`: optional Panel 2.x server add-on installer extension for Minecraft and FiveM.
- `scripts/installer-ui.sh`: keyboard-driven menu and confirmation summary.
- `scripts/panel-compat.sh`: exact Panel version and layout checks.
- `scripts/rollback.sh`: safe, ATYRO-only restore using an installer backup.
- `scripts/verify-manifest.mjs`, `scripts/verify-css.mjs`: local manifest and stylesheet checks.
- `.github/workflows/ci.yml`: native 2.0.0 builds, add-on package checks, and 1.11.11/1.12.3 legacy installation checks.
- `.github/workflows/preview-pages.yml`: publishes the standalone preview under `/preview/` on GitHub Pages.
- `.github/workflows/release.yml`: publishes checksummed packages and installer bundles after main-branch CI succeeds.
