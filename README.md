# ATYRO CLOUD

ATYRO CLOUD is an original graphite-and-crimson theme for Pterodactyl, with a restrained starfield and soft nebula colour in the dark interface. Red remains the action colour, so the space treatment stays quiet and readable. It styles the Panel's existing interface and leaves authentication, permissions, routes, APIs, and server controls with Pterodactyl.

The theme keeps the exact creator credit **MADE BY TANVEER**. It does not replace the Panel with a separate client or admin system.

## Browser preview

Open the [ATYRO CLOUD preview](https://tanveer9830.github.io/Theme/preview/) on desktop or mobile. Switch between Client and Admin, browse the sample server list, and review the console and node layouts.

The interface reflows for narrow phones, tablets, laptops, and large desktop screens. It uses system font fallbacks and includes touch-sized controls, iOS safe-area spacing, and input sizing that avoids Safari's automatic zoom on focus.

The preview is self-contained and uses fictional names, addresses, status, and metrics. Its buttons demonstrate the interface only; no request is sent to Pterodactyl. The actual theme continues to use the Panel's APIs and permission checks.

## Verified compatibility

| Pterodactyl release | ATYRO format | Verification |
|---|---|---|
| 1.11.11 | Legacy Blade/CSS adapter | CI install, repeat install, and uninstall |
| 1.12.3 | Legacy Blade/CSS adapter | CI install, repeat install, and uninstall |
| 2.0.0 | Native `.pteroext` theme | SDK build, type checks, tests, doctor, and package checks in CI |

The installer checks the Panel's own `CHANGELOG.md` and refuses versions outside this matrix. The project brief names 2.0.6, but the [official Pterodactyl releases](https://github.com/pterodactyl/panel/releases) currently list 2.0.0 as the stable 2.x release. ATYRO does not claim or install support for 2.0.6.

## Install on an existing Panel

Download the installer bundle and its checksum from the [latest GitHub release](https://github.com/Tanveer9830/Theme/releases/latest). Check the bundle, extract it, then run the local installer from the extracted directory:

```bash
sha256sum --check --ignore-missing SHA256SUMS
sudo bash install.sh --panel-dir /var/www/pterodactyl
```

The installer shows a keyboard-driven menu, detects the exact Panel version, presents the matching package and backup location, and waits for confirmation before changing files. It installs the theme only; install Pterodactyl separately. Unknown versions stop before modification.

For automation, provide both flags and the target directory:

```bash
sudo bash install.sh --panel-dir /var/www/pterodactyl --non-interactive --yes
```

The same release bundle contains `get.sh` for a native 2.0.0 install and `legacy-v1/install.sh` for the two verified 1.x releases. Prefer the root `install.sh` so version detection and the summary run first.

## Install the game add-on extension

The optional installer is a separate extension for the CI-verified Pterodactyl 2.0 release; it is not included in the theme installer flow. Download `atyro-installer.pteroext` from the [latest release](https://github.com/Tanveer9830/Theme/releases/latest), verify it with the release `SHA256SUMS`, place it somewhere readable by the Panel account, then install it from the Panel directory:

```bash
sha256sum --check --ignore-missing SHA256SUMS
sudo -u www-data php artisan p:extension:install /path/to/atyro-installer.pteroext --enable
```

Replace `www-data` with the account that owns the Panel installation. The server navigation will show **Add-ons** and the console will show an installer link. Users need file read and file create permission for the install flow; FiveM ZIP extraction also requires file archive permission.

The extension package carries its own ATYRO game icon, shown on the Panel's extension card and in the installer screen.

Minecraft starts with LuckPerms, EssentialsX, and ViaVersion from Modrinth. Select a loader and exact Minecraft version first. The extension checks the downloaded JAR against the catalog SHA-512 and does not overwrite an existing file or auto-install dependencies. FiveM imports a trusted ZIP containing one resource folder and its manifest into `/resources/[atyro]`; review the files and add the displayed `ensure` line to `server.cfg` yourself. Check creator licensing and dependencies before use.

## Update and recover

Extract and verify the current installer bundle, then run:

```bash
sudo bash update.sh /var/www/pterodactyl
```

The 2.x installer retains a private ATYRO-only backup under `storage/app/atyro-backups`, checks the package before install, and verifies that ATYRO is enabled afterward. Pterodactyl also restores the previous extension if its install or activation fails.

To restore the ATYRO state captured by the installer:

```bash
sudo bash scripts/rollback.sh /var/www/pterodactyl /path/to/atyro-backups/atyro-XXXXXXXX.tar.gz
```

The rollback restores only ATYRO and preserves unrelated extensions. On 1.x, use `sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl` to restore the saved Blade templates and stylesheet.

## Features

- Responsive client dashboard, navigation, server cards, and sign-in styling.
- Original celestial background treatment with a subtle starfield and custom orbital artwork.
- Native Panel theme settings for branding, color schemes, and presentation.
- Legacy stylesheet adapter for the tested 1.x releases.
- Panel-owned authentication, APIs, console, file operations, and authorization.
- Separate Panel 2.x game add-on extension with a verified Modrinth Paper catalog and a FiveM resource ZIP importer.
- Standalone client/admin and add-on preview with sample content clearly labelled.

## Build and checks

The CI workflow checks the native theme and game add-on extensions against Pterodactyl 2.0.0 and the legacy adapter independently against 1.11.11 and 1.12.3. A CI release contains both `.pteroext` packages, the legacy adapter, the theme installer bundle, and `SHA256SUMS`.

A checksum downloaded from the same release confirms the files match that release's checksum list; it is not an independent signature of the publisher. Review the release and source before running installer code as root.

See [installation](docs/INSTALL.md), [updating](docs/UPDATING.md), [security](docs/SECURITY.md), and [development checks](docs/DEV_TEST.md) for details.

## License

Original ATYRO CLOUD project code and documentation are released under the [MIT License](LICENSE). Third-party packages, icons, Pterodactyl marks, and game add-on resources keep their own license terms; see [license notes](LICENSE-NOTES.md) before redistributing a bundle.
