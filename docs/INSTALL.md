# Install

ATYRO CLOUD targets Pterodactyl Panel 2.0.x. It is not a Pterodactyl 1.11.x theme.

## From a GitHub release

The installer needs `curl`, PHP CLI, `sha256sum`, `unzip`, and a working Pterodactyl 2.0 installation. Node.js is not required on the production host.

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Add `--activate` to activate ATYRO globally. Otherwise, use **Admin → Themes → Preview for me** before activation. The installer verifies the release checksum and archive, then backs up the existing extensions directory before installation. A missing asset or checksum stops installation before the Panel is modified.

## From source (development checkout only)

Install Panel dependencies at the Panel root:

```bash
composer install --no-dev --no-interaction
npm ci
npm run sdk:testing
```

Then use:

```bash
/path/to/Theam/scripts/install-local.sh /path/to/pterodactyl-panel
```

The script links the Panel SDK, reuses the root dependency tree, stages the source, runs checks/build/doctor, and only then replaces the development extension. It does not run nested npm install.

## Recovery

```bash
php artisan p:theme:reset
php artisan p:extension:remove atyro
```

Pterodactyl 2.0 safe mode (`?safe_mode=1`) bypasses extension themes for the current request.
