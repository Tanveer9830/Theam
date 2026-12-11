# Install and update

## Install Panel + ATYRO in one command

Run on a supported Ubuntu/Debian VPS as root:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/install.sh)
```

The root `install.sh` entry point delegates to `install-all.sh`. If a Panel already exists at `/var/www/pterodactyl`, it skips Panel installation and installs the matching theme. If no Panel exists, it starts the community-maintained interactive Pterodactyl installer; choose Panel (not Wings-only), complete all prompts, and allow the wrapper to detect the installed version and install ATYRO.

The fresh Panel installer is community-maintained and is not the official Pterodactyl project. Back up the VPS and review its source before execution. Do not run a production Panel installation inside GitHub Codespaces or a restricted container without the required system services.

## Update theme only

```bash
sudo bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/update.sh)
```

This detects Panel 1.x/2.x and updates only the matching ATYRO theme. It does not reinstall Pterodactyl.

## Panel 2.x only

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

## Panel 1.x only

Extract `atyro-legacy-v1.tar.gz` from the latest GitHub Release and run `sudo bash legacy-v1/install.sh /var/www/pterodactyl`.

## Recovery

For 1.x, run `sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl`. For 2.x, run `php artisan p:theme:reset` followed by `php artisan p:extension:remove atyro`.
