# ATYRO CLOUD — Pterodactyl 2.0 theme

A black-and-crimson theme built on the official Pterodactyl 2.0 theme SDK. It uses the native theme chain, theme settings, design tokens, replaceable layouts and views, and the Panel's built-in safe-mode fallback.

**Compatibility:** Pterodactyl Panel 2.0.x, PHP 8.3+, Node.js 22.12+ for source builds. It is not compatible with Pterodactyl 1.11.x.

## Features

- Black, crimson and AMOLED styling, with dark and light schemes.
- Branded sign-in layout while retaining the Panel's native authentication form.
- Responsive sidebar with desktop rail mode and mobile drawer.
- Dashboard overview, server search, server cards and live CPU/RAM/disk usage when the Panel supplies it.
- Server power controls use the Panel's own actions and permissions.
- Admin-configurable branding, colours, effects, links and announcement text.
- Classic theme fallback and Panel safe mode remain available.

## One-command installation

On a working Pterodactyl 2.0 Panel host:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Add `--activate` to activate ATYRO globally. Without it, install the theme and use **Admin → Themes → Preview for me** before global activation. The installer verifies the downloaded archive against `SHA256SUMS`, validates the archive, and backs up the existing extensions directory before installation.

A GitHub Release is published automatically only after the main-branch CI build, typecheck, tests, build, extension doctor and package validation all pass. Each release contains the exact assets `atyro.pteroext` and `SHA256SUMS`. To pin a release, set `ATYRO_TAG=v1.1.1` before the command.

## Build from source

Use a separate Pterodactyl 2.0 development checkout, not a production Panel. Install the Panel's PHP and frontend dependencies from the Panel root first:

```bash
cd /path/to/pterodactyl-panel
composer install --no-dev --no-interaction
npm ci
npm run sdk:testing
```

Then run:

```bash
/path/to/Theam/scripts/install-local.sh /path/to/pterodactyl-panel
```

The source installer links the Panel's SDK and reuses the Panel's installed frontend toolchain. It does not run a second nested npm install. It generates theme setting types, runs verification, typecheck, Vitest, build and the Panel extension doctor, then swaps the source into the development Panel.

## Verification

GitHub Actions builds against the official `pterodactyl/panel` `v2.0.0` source. It generates the SDK test runtime, links the local SDK, runs manifest/CSS verification, setting type generation, TypeScript checks, Vitest, production build, extension doctor and package/archive/checksum validation.

Automated CI does not replace a real installation and manual mobile/desktop review on a disposable test Panel.

## Recovery

To return to the built-in theme:

```bash
php artisan p:theme:reset
```

To remove ATYRO after resetting the active theme:

```bash
php artisan p:extension:remove atyro
```

Pterodactyl 2.0 safe mode (`?safe_mode=1`) bypasses extension themes for the current request.

## Repository

[github.com/Tanveer9830/Theam](https://github.com/Tanveer9830/Theam)
