# ATYRO CLOUD Theme

Premium black-and-crimson theme for **Pterodactyl Panel 2.0.x**.

## Source package

Download the complete fixed source package:

- [atyro-cloud-theme-1.1.0-source.zip](./atyro-cloud-theme-1.1.0-source.zip)

The ZIP contains the theme source, settings, scripts, documentation, and its own CI/release workflow templates.

## Compatibility

- Pterodactyl Panel: 2.0.x (built against the official v2.0.0 SDK)
- PHP: 8.3+
- Node.js: 22.12+ for source builds
- Not compatible with Pterodactyl 1.11.x.

## Verification

Static manifest, CSS, shell syntax, and metadata checks pass in the build workspace. Full SDK typecheck, Vitest, production build, Panel doctor/package, and mobile/browser integration checks are run by the repository's GitHub Actions workflow where configured. A real production Panel installation and manual mobile browser review remain separate checks.

## Safety

Do not install on a production panel until the CI workflow succeeds and the built package has been tested on a disposable Pterodactyl 2.0 instance. The source ZIP is not a compiled `.pteroext` release.
