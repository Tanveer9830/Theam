# GitHub and releases

Repository: https://github.com/Tanveer9830/Theam

The `main` branch runs `.github/workflows/ci.yml` on pushes and pull requests. CI checks out Pterodactyl Panel `v2.0.0`, installs the Panel dependencies, builds the SDK test runtime, links the local SDK into the theme, then runs verification, setting type generation, typecheck, Vitest, build, extension doctor, package validation and checksum generation.

A successful push to `main` uploads the verified `atyro.pteroext` and `SHA256SUMS` artifact. The release workflow consumes that exact artifact from the successful CI run and publishes a GitHub Release tagged from `extension.json`'s version (for example, `v1.1.1`). This prevents the release from packaging a different or untested commit.

For a later release, update the version in both `package.json` and `extension.json`, add a changelog entry, and push to `main`. The workflow will not overwrite an existing version tag.

The installer defaults to `Tanveer9830/Theam` and verifies the package against `SHA256SUMS`. Set `ATYRO_REPO=owner/repo` only when installing from a fork or another repository.
