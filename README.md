# ATYRO CLOUD — Pterodactyl 2.0 theme

A black-and-crimson theme built on the official Pterodactyl 2.0 theme SDK. It uses the native theme chain, theme settings, design tokens, replaceable layouts and views, and the panel's built-in safe-mode fallback.

**Compatibility:** Pterodactyl Panel 2.0.x, PHP 8.3+, Node.js 22.12+ for source builds. It is not compatible with Pterodactyl 1.11.x; that release line uses a different frontend and extension system.

## Features

- Black, crimson and AMOLED styling, with dark and light schemes.
- Branded sign-in layout while retaining the Panel's native authentication form.
- Responsive sidebar with desktop rail mode and mobile drawer.
- Dashboard overview, server search, server cards, and live CPU/RAM/disk usage when the Panel supplies it.
- Server power controls use the Panel's own actions and permissions.
- Admin-configurable branding, colours, effects, links and announcement text.
- Classic theme fallback and Panel safe mode remain available.

## Install from GitHub Releases

After a successful tagged release, run this on the Panel host:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Add `--activate` to activate ATYRO for all users. Without it, install and enable the theme, then use **Admin → Themes → Preview for me** before activating globally.

The installer downloads `atyro.pteroext` and verifies it against the release's `SHA256SUMS` before asking the Panel to install it. For a pinned release, use `ATYRO_TAG=v1.1.0` before the command. You may also set `ATYRO_SHA256` to an independently obtained package hash.

## Build from source

Use a separate Pterodactyl 2.0 development checkout, not a production Panel:

```bash
./scripts/install-local.sh /path/to/pterodactyl-panel
```

The script installs the theme dependencies, generates theme setting types, runs the typecheck and Vitest suite, builds the frontend, runs the Panel extension doctor, and only then swaps the source into the development Panel. It preserves the previous ATYRO source if the final publish step fails.

## Verification

GitHub Actions builds against the official `pterodactyl/panel` `v2.0.0` source. It installs the Panel's frontend dependencies, builds the SDK test runtime, generates theme setting types, runs TypeScript and Vitest, builds the production assets, runs `p:extension:doctor`, and packages/checks the `.pteroext` archive. The workflow uploads the package as a build artifact.

A green CI run verifies these automated checks. A real production-panel installation and manual mobile-browser review are still separate release checks and should be done on a disposable/test Panel before production use.

## Recovery

To return to the built-in theme:

```bash
php artisan p:theme:reset
```

To remove ATYRO after resetting the active theme:

```bash
php artisan p:extension:remove atyro
```

Pterodactyl 2.0 also supports safe mode (`?safe_mode=1`) to load the classic theme when diagnosing a broken theme.

## Repository

[github.com/Tanveer9830/Theam](https://github.com/Tanveer9830/Theam)
