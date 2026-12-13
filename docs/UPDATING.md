# Updating ATYRO CLOUD

1. Download `atyro-theme-installer.tar.gz` and `SHA256SUMS` from the [latest release](https://github.com/Tanveer9830/Theam/releases/latest).
2. Verify the bundle with `sha256sum --check --ignore-missing SHA256SUMS` and extract it.
3. Run `sudo bash update.sh /var/www/pterodactyl` from the extracted folder.
4. Review the installer summary and confirm the update.

The updater uses the local, verified bundle and does not download a shell script from the moving `main` branch. The native 2.x package is checked with `p:extension:doctor`; Pterodactyl keeps the old extension if installation or activation fails. ATYRO also stores a private backup of its previous extension and enabled state under `storage/app/atyro-backups`.

The compatibility workflow currently verifies Pterodactyl 1.11.11, 1.15.3, and 2.0.0. Test Panel upgrades on a copy first. For any other Panel version, wait until CI includes it in the compatibility matrix; do not bypass the installer's version check.

To restore the saved ATYRO state, run `sudo bash scripts/rollback.sh <panel-directory> <backup-archive>`. This restores only ATYRO and leaves other extensions alone.

To update the optional game add-on extension, verify the newly released `atyro-installer.pteroext` checksum and install it from the Panel directory as the Panel service account with `php artisan p:extension:install /path/to/atyro-installer.pteroext --replace --enable`.
