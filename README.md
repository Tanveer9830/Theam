# ATYRO CLOUD Theme

Custom Pterodactyl Panel theme project targeting **Panel 2.0.x**.

## Compatibility
- Pterodactyl Panel 2.0.x only (SDK v2.0.0 target)
- PHP 8.3+
- Node.js 22.12+ for source development/builds
- Not compatible with Pterodactyl 1.11.x

## Repository status
- `get.sh`: one-command installer script is committed.
- Theme source tree: not uploaded yet.
- Packaged release (`atyro.pteroext` and `SHA256SUMS`): not published yet.
- GitHub Releases currently has no release, so the installer will stop safely and report that no package is available.

## One-command install (once a verified release is published)

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl
```

Add `--activate` to activate after installation:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Tanveer9830/Theam/main/get.sh) /var/www/pterodactyl --activate
```

The installer checks for Panel 2.0+, downloads the release package, verifies its checksum, and creates a backup before installing. Do not run it on a production Panel until a verified release exists; test on a disposable Panel first.

## Verification status
Basic package and script checks were completed locally. Full Panel SDK typecheck, Vitest suite, production build, extension doctor/package, actual Panel installation, and real mobile-browser tests have not been completed. This repository is not yet a verified release.
