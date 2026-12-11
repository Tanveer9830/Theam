# Install

ATYRO CLOUD has separate installers for the two Pterodactyl frontend generations.

## One command: Panel + theme

Run as root:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/install-all.sh)
```

If Panel is already installed at `/var/www/pterodactyl`, the script skips Panel setup and installs the matching theme. If no Panel is present, it starts the community-maintained interactive Pterodactyl installer, waits for that process to finish, detects the installed Panel generation, and installs the corresponding ATYRO package.

This wrapper does not silently erase or replace a non-empty directory without a Panel `artisan` file. The community Panel installer is not the official Pterodactyl project; review it and take a backup before fresh installation.

## Panel 2.x only

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Add `--activate` to activate globally; otherwise preview from Admin → Themes → Preview for me. The installer verifies the package checksum, validates the archive, and backs up the extensions directory.

## Panel 1.x only

Extract the `atyro-legacy-v1.tar.gz` release asset and run:

```bash
sudo bash legacy-v1/install.sh /var/www/pterodactyl
```

The installer modifies only the client wrapper and AdminLTE layout to load the legacy stylesheet. It creates a backup first and is safe to rerun for stylesheet updates.

Uninstall and restore the original templates:

```bash
sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl
```

## Recovery on 2.x

```bash
php artisan p:theme:reset
php artisan p:extension:remove atyro
```

The legacy 1.x adapter does not use the 2.x extension manager.
