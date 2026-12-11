# Changelog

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
