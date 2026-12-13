# Install ATYRO CLOUD

ATYRO installs into an existing Pterodactyl Panel. It does not install Pterodactyl or Wings.

## Get and verify the bundle

Download `atyro-theme-installer.tar.gz` and `SHA256SUMS` from the [latest release](https://github.com/Tanveer9830/Theam/releases/latest). The checksum file is published with the release, so the check confirms file integrity but does not independently authenticate the publisher.

```bash
sha256sum --check --ignore-missing SHA256SUMS
tar -xzf atyro-theme-installer.tar.gz
```

Review the scripts if required by your hosting policy, then run the installer from the extracted directory:

```bash
sudo bash install.sh --panel-dir /var/www/pterodactyl
```

The installer first shows ATYRO CLOUD branding, then offers Install or Exit. It reads the installed version from the Panel's changelog and offers the matching legacy or native package. It shows the target, package, and backup location before asking for confirmation.

Verified targets are Pterodactyl 1.11.11, 1.12.3, and 2.0.0. Other versions stop safely. Pterodactyl 2.0.6 is not listed as an official release at the time this documentation was updated.

The installer does not fetch or run a third-party Pterodactyl installer. If no Panel is found, install Pterodactyl using its official instructions and rerun ATYRO.

## Non-interactive installation

Use only after reviewing the package and target:

```bash
sudo bash install.sh --panel-dir /var/www/pterodactyl --non-interactive --yes
```

`--yes` is required together with `--non-interactive`. `--activate` is available only for the native Pterodactyl 2.0.0 theme.

## Direct package installers

Prefer `install.sh`, which detects and checks the target. If you need the generation-specific script, run it from the verified installer bundle:

```bash
sudo bash get.sh /var/www/pterodactyl
sudo bash legacy-v1/install.sh /var/www/pterodactyl
```

`get.sh` installs the native 2.0.0 extension. The legacy script installs the CSS adapter on 1.11.11 or 1.12.3.

## Remove or restore

For Pterodactyl 1.x:

```bash
sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl
```

For Pterodactyl 2.x, use the backup path printed by `get.sh`:

```bash
sudo bash scripts/rollback.sh /var/www/pterodactyl /path/to/atyro-backups/atyro-XXXXXXXX.tar.gz
```

To remove the native theme entirely instead of restoring a previous version, run from the Panel directory:

```bash
sudo bash scripts/uninstall.sh /var/www/pterodactyl
```

## Optional game add-on extension

Download and verify `atyro-installer.pteroext` from the latest release. Install it from the Panel directory as the Panel's service account:

```bash
sha256sum --check --ignore-missing SHA256SUMS
sudo -u www-data php artisan p:extension:install /path/to/atyro-installer.pteroext --enable
```

Use the Panel account on your server. This extension targets the CI-verified Pterodactyl 2.0 release and is not part of the theme package. Minecraft JARs are installed into `/plugins`; FiveM ZIP resources go under `/resources/[atyro]`. File permissions are enforced by the Panel. The FiveM importer does not change `server.cfg` or install a resource's dependencies.
