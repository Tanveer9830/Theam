# Changelog

## Unreleased

- Refine the theme with an original low-contrast starfield, restrained nebula atmosphere, and custom orbital dashboard art while keeping crimson as the action colour.
- Improve the preview's spacing and phone metric layout, add page metadata, and publish the license alongside the standalone preview.
- Add the MIT license and clarify how it relates to third-party dependencies and game add-on resources.
- Rename the GitHub repository to `Theme` and update the preview, release, and installer links.
- Add clear keyboard focus styling and avoid fixed background painting on mobile browsers.
- Move GitHub Actions checkout and Node setup steps to Node 24-compatible releases.
- Move artifact transfer steps to Node 24-compatible releases.

## 1.1.4

- Add a separate Pterodactyl 2.x game add-on installer for Modrinth Paper plugins and FiveM resource ZIPs.
- Verify Minecraft JAR hashes, enforce Panel file permissions, avoid overwrites, and leave FiveM startup configuration for server owners to review.
- Add the Add-ons view to the static preview, publish it through GitHub Pages, and include a separate extension package in CI releases.
- Update the legacy adapter cache version and use an ATYRO-only theme removal script.

## 1.1.3

- Replace the remote full-Panel bootstrap with a local, keyboard-driven theme installer for verified Panel versions.
- Add exact compatibility checks and CI coverage for Pterodactyl 1.11.11, 1.12.3, and 2.0.0; document that 2.0.6 is not an available verified target.
- Add post-install checks and ATYRO-only backup/rollback for the native extension.
- Package and checksum the installer bundle with each release.
- Rebuild the browser preview with client, admin, server, console, activity, and node views; mark all sample content and preview-only actions.

## 1.1.2

- Add a separate legacy adapter for Pterodactyl 1.x instead of trying to load a 2.x extension package on the old frontend.
- Add a safe Panel 1.x installer with backups, idempotent updates, and exact template restoration on uninstall.
- Add a combined interactive Panel + ATYRO bootstrap that detects the installed Panel generation.
- Add CI coverage for the latest 1.x release and package both compatibility installers.
- Add the visible “Made by Tanveer” watermark to both theme generations.

## 1.1.1

- Fix CI dependency resolution by reusing the Panel 2.0 frontend dependency tree and explicitly linking the Panel SDK.
- Make source installation use the Panel's installed toolchain instead of running a second npm dependency installation inside the extension.
- Publish a verified GitHub Release automatically after the main-branch CI build passes.
- Ensure releases contain the exact `atyro.pteroext` and `SHA256SUMS` assets required by the one-command installer.
- Improve installer download errors, checksum handling, and archive validation.

## 1.1.0

- Align package and extension versions.
- Add Panel PHP compatibility requirement.
- Build CI and release workflows against the official Pterodactyl 2.0 SDK and generate its test runtime.
- Generate theme setting types before TypeScript checks.
- Add extension doctor and package archive verification to CI.
- Make the source installer stage-first and restore the previous source if publishing fails.
- Pin the release installer to Tanveer9830/Theam and verify downloaded assets with SHA256SUMS.
- Avoid deleting the Panel's full extensions directory during rollback.

## 1.0.0

- Initial ATYRO CLOUD theme package.

