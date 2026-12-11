# Install

ATYRO CLOUD targets Pterodactyl Panel 2.0.x. It is not a Pterodactyl 1.11.x theme.

## A. From a GitHub release (recommended)

The release installer needs `curl`, PHP CLI, `sha256sum`, and a working Panel 2.0 installation. No Node.js is required on the production host.

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Add `--activate` to make ATYRO the global theme. Without it, use **Admin → Themes → Preview for me** before global activation. The installer verifies `atyro.pteroext` with the published `SHA256SUMS` file before installing it and saves an extensions backup under `storage/app/atyro-backups` by default.

## B. From source (development copy only)

Requirements: Pterodactyl 2.0 source checkout with `packages/sdk`, PHP 8.3+, Composer, and Node.js 22.12+.

```bash
./scripts/install-local.sh /path/to/pterodactyl-panel
```

This stages the source in the Panel's extensions directory, installs dependencies, generates theme types, runs typecheck/tests/build/doctor, and only then publishes the new source. It keeps the previous source available to restore if publishing fails.

## Update

Install a newer release using the same command. The Panel's installer replaces the package while preserving the extension's enabled state and settings as supported by the Panel.

## Remove / recovery

To return to classic:

```bash
php artisan p:theme:reset
```

Then remove the extension:

```bash
php artisan p:extension:remove atyro
```

For emergency diagnosis, Pterodactyl 2.0 safe mode (`?safe_mode=1`) bypasses extension themes for the current request.
