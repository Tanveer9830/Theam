# ATYRO CLOUD — Pterodactyl theme

A black-and-crimson hosting-panel theme with responsive layouts, branded sign-in styling, server cards, and the visible **Made by Tanveer** watermark.

## Live browser preview

Open the [ATYRO browser preview](https://tanveer9830.github.io/Theam/preview/) on your phone or desktop. It includes an interactive **Client view / Admin view** switch and requires no Pterodactyl installation.

To enable it, turn on **Settings → Pages** for this repository and select the `main` branch with the `/ (root)` folder. GitHub Pages may take a few minutes to publish after enabling.

The preview is a standalone visual mockup; its buttons do not connect to a live Panel or perform real server actions.

## Compatibility

| Panel line | Install format | Compatibility |
|---|---|---|
| Pterodactyl 2.x | Native `.pteroext` extension | Official 2.0 SDK |
| Pterodactyl 1.11.x–1.x | Legacy Blade + React/Tailwind CSS adapter | Version-checked legacy adapter |

The two Panel generations use different frontend architectures. ATYRO ships separate install formats; do not install the 2.x `.pteroext` on 1.x. The legacy adapter styles existing 1.x client and admin views without replacing authentication, permissions, APIs, routes, or server actions.

## One-command install: Panel + ATYRO

Run on a supported Ubuntu/Debian VPS as root:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/install.sh)
```

The menu-free bootstrap:
- Detects an existing Panel at `/var/www/pterodactyl` and skips Panel installation.
- If no Panel exists, starts the community-maintained interactive Pterodactyl installer. Choose **Panel**, not Wings-only, and complete its prompts.
- Detects the installed Panel generation and installs the matching ATYRO format after Panel setup finishes.
- Refuses to overwrite a non-empty Panel directory that has no `artisan` file.

Add `--activate` to activate ATYRO globally on supported 2.x installations. The 1.x adapter applies its stylesheet to the client and AdminLTE views.

**Important:** the fresh Panel setup uses the community-maintained `pterodactyl-installer.se` script, not an official Pterodactyl installer. Review that project's current source and take a VPS snapshot/backup before running. Do not use Codespaces or a restricted container as a production Panel host: database and system-service installation needs a real supported server.

## Theme only

For 2.x:

```bash
sudo bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

For 1.x, use the `atyro-legacy-v1.tar.gz` asset from the latest GitHub Release and run `legacy-v1/install.sh` from the extracted bundle.

## Update theme

Update the theme without reinstalling the Panel:

```bash
sudo bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/update.sh)
```

Optional custom Panel directory:

```bash
sudo bash update.sh /path/to/pterodactyl
```

The updater detects Panel 1.x/2.x, verifies release checksums for the 1.x adapter, and uses the existing generation-specific installer. Existing install backups are retained by the installers.

## Uninstall / recovery

For 1.x:

```bash
sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl
```

For 2.x:

```bash
cd /var/www/pterodactyl
php artisan p:theme:reset
php artisan p:extension:remove atyro
```

## Features

- Black, crimson and AMOLED styling, with dark and light schemes on 2.x.
- Branded sign-in layout while retaining native Panel authentication.
- Responsive navigation, mobile drawer, dashboard overview and server cards on 2.x.
- Legacy CSS styling for the 1.x React client and AdminLTE administration pages.
- Existing Panel permissions, API calls, authentication, server controls and routes remain in control.
- Admin-editable branding settings on 2.x.
- **Made by Tanveer** watermark.

## Build and verification

GitHub Actions builds the native 2.x extension against the official 2.0 SDK and separately tests installation/update/uninstall of the 1.x adapter against the Pterodactyl 1.x source. A successful main-branch CI run publishes both release formats and SHA256 checksums.

A CI pass is not a substitute for a manual browser review on a disposable test Panel.

## Repository

https://github.com/Tanveer9830/Theam
