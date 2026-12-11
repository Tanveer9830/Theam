# GitHub and releases

Repository: https://github.com/Tanveer9830/Theam

The main CI workflow checks both supported Panel generations:

- **2.x:** builds against the official Panel 2.0 SDK, verifies manifest/CSS, generates setting types, runs TypeScript checks and tests, builds the theme, runs the extension doctor, packages `atyro.pteroext`, and checks the archive.
- **1.x:** checks out Pterodactyl v1.15.3, runs the legacy installer, verifies both Blade integrations and the CSS asset, repeats the install to test idempotency, then uninstalls and verifies that the original templates are restored.

A successful push to main uploads a tested release artifact containing:
- `atyro.pteroext` — native Panel 2.x extension.
- `atyro-legacy-v1.tar.gz` — Panel 1.x CSS/Blade adapter.
- `SHA256SUMS` — SHA-256 hashes for both installer packages.

The release workflow downloads the artifact from that exact successful CI run, verifies both packages and checksums, and publishes a release named from `extension.json`'s version. It does not overwrite an existing version tag.

For a later release, update the version in both `package.json` and `extension.json`, add a changelog entry, and push to main. Releases are only published after the whole CI workflow passes.
