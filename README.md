# ATYRO CLOUD Theme — repository setup

This repository is reserved for the ATYRO CLOUD theme for **Pterodactyl Panel 2.0.x**.

## Compatibility

- Pterodactyl Panel 2.0.x (SDK v2.0.0 target)
- PHP 8.3+
- Node.js 22.12+ for source builds
- Not compatible with Pterodactyl 1.11.x

## Project package

The repaired source package is currently attached to the ChatGPT conversation as:

`atyro-cloud-theme-1.1.0-source.zip`

It is not yet stored in this GitHub repository. The GitHub connection available for this task can create text files and Git objects, but does not expose a binary upload operation for this ZIP. I am not marking the source as uploaded until it is actually present in the repository.

## Changes prepared in the source package

- Aligned package and extension version to 1.1.0.
- Added PHP compatibility metadata.
- Reworked CI/release workflow setup to install Panel frontend dependencies and build the SDK test runtime before type generation, tests and build.
- Made local source installation stage-first and rollback-aware.
- Made the release installer use this repository by default and verify SHA256SUMS.
- Avoided deleting the entire extensions directory during rollback.
- Updated install and verification documentation.

## Verification status

Manifest, CSS, shell syntax, JavaScript config syntax, and package/manifest metadata checks pass in the local workspace.

The full SDK typecheck, Vitest suite, production build, Panel doctor/package, actual Panel installation, and real mobile-browser checks have **not** been completed. They require the actual Pterodactyl 2.0 checkout and a separate test Panel. Do not treat this repository setup or source ZIP as a verified release.

## Safety

Test on a disposable Panel first. Do not install an unverified extension on a production Panel.
