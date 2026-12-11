# ATYRO CLOUD — Pterodactyl theme

A black-and-crimson hosting-panel theme with a responsive layout, branded sign-in styling, server cards, and the visible **Made by Tanveer** watermark.

## Compatibility

| Panel line | Install format | Compatibility |
|---|---|---|
| Pterodactyl 2.x (including compatible 2.0 patch releases) | Native `.pteroext` extension | Official 2.0 SDK |
| Pterodactyl 1.11.x–1.x | Legacy Blade + React/Tailwind CSS adapter | Tested against the supplied v1.12.3 source ZIP and CI-tested against v1.15.3 |

The two Panel generations use different frontend architectures. ATYRO therefore ships separate install formats; **do not install the 2.x `.pteroext` on 1.x**. The legacy adapter styles the existing 1.x interface and does not replace its login form, permissions, APIs, routes, or server actions.

The public Pterodactyl release stream currently identifies stable 2.x as v2.0.0 and the latest 1.x line as v1.15.3. “2.0.6” is not the current official upstream release label; this theme declares compatibility with the 2.x SDK range rather than depending on a single patch label.

## One-command Panel + theme bootstrap

Run as root on Ubuntu/Debian:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/install-all.sh)
```

- If a Panel already exists at `/var/www/pterodactyl`, the script detects its generation and installs the matching ATYRO format without reinstalling the Panel.
- If no Panel exists, it starts the community-maintained interactive Pterodactyl installer first. Select **Panel** (not Wings-only), complete the prompts, and then ATYRO installs automatically.
- Add `--activate` to activate ATYRO immediately on 2.x. The 1.x CSS adapter applies immediately.
- The Panel installer is community-maintained, not the official Pterodactyl project. Review its source and take a VPS backup before a fresh installation.

## Install theme only

### Pterodactyl 2.x

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Append `--activate` to make ATYRO the global theme. Otherwise, use Admin → Themes → Preview for me before activation. The installer checks the release SHA-256 checksum and backs up the existing extensions directory.

### Pterodactyl 1.x

Download the release bundle `atyro-legacy-v1.tar.gz`, extract it, and run:

```bash
sudo bash legacy-v1/install.sh /var/www/pterodactyl
```

The 1.x installer backs up the client and admin Blade templates, adds the stylesheet to both views, and can safely be run again to update the CSS. To remove it and restore the original files:

```bash
sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl
```

## Features

- Black, crimson and AMOLED styling, with dark and light schemes on 2.x.
- Branded sign-in layout while retaining the Panel's native authentication form.
- Responsive navigation, mobile drawer, dashboard overview and server cards on 2.x.
- Legacy CSS styling for the 1.x React client and AdminLTE administration pages.
- Existing Panel permissions, API calls, authentication, server controls and routes remain in control.
- A small, non-interactive **Made by Tanveer** watermark on both generations.

## Build and verification

GitHub Actions builds the native 2.x extension against the official 2.0 SDK, runs verification/typecheck/tests/build/extension doctor/archive validation, and separately installs, updates and uninstalls the 1.x adapter against the 1.x Panel source. A successful main-branch run publishes both formats and their SHA256 manifest.

Automated CI is not a substitute for a manual mobile/desktop browser review on a disposable test Panel before production use.

## Recovery

For 2.x, return to classic and remove the extension:

```bash
php artisan p:theme:reset
php artisan p:extension:remove atyro
```

For 1.x, run the legacy `uninstall.sh` to restore the original Blade templates from backup.

## Repository

[github.com/Tanveer9830/Theam](https://github.com/Tanveer9830/Theam)
