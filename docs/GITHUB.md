# GitHub releases and compatibility checks

The CI workflow builds the native extension against Pterodactyl v2.0.0 and checks the legacy adapter against v1.11.11 and v1.12.3. It verifies the manifest and CSS, generates extension types, runs TypeScript checks and tests, builds and packages the native theme, then runs legacy install, repeated install, and uninstall checks on both 1.x source snapshots.

A successful main-branch CI run uploads these release artifacts:

- `atyro.pteroext` — native Pterodactyl 2.0.0 extension.
- `atyro-legacy-v1.tar.gz` — legacy CSS/Blade adapter.
- `atyro-installer.pteroext` — optional game add-on extension for Paper Minecraft and FiveM resource ZIPs.
- `atyro-theme-installer.tar.gz` — local, interactive theme installer and recovery scripts.
- `SHA256SUMS` — SHA-256 values for the packages.

The release workflow verifies these files and publishes them under the version from `extension.json`. It does not overwrite an existing tag. The checksum list is distributed beside the artifacts and does not independently prove who published them.

The separate public preview deploys to `https://tanveer9830.github.io/Theme/preview/` when the preview or its workflow changes on `main` or the current review branch. Its controls are static examples; they do not connect to a Panel.

The PDF project brief asks for Pterodactyl 2.0.6. The official release list currently shows v2.0.0 as the stable 2.x release; ATYRO does not claim 2.0.6 support until an official release exists and CI verifies it.
