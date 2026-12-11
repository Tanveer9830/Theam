# GitHub and releases

Repository: https://github.com/Tanveer9830/Theam

The repository's `main` branch runs `.github/workflows/ci.yml` on pushes and pull requests. CI checks out the matching Pterodactyl Panel source tag, installs PHP and frontend dependencies, builds the Panel SDK test runtime, generates theme setting types, runs typecheck and Vitest, builds the theme, runs `p:extension:doctor`, and creates/checks a `.pteroext` archive.

To publish a release after CI is green:

```bash
git tag v1.1.0
git push origin v1.1.0
```

The release workflow repeats the full build/test/doctor/package sequence and publishes:

- `atyro.pteroext`
- `SHA256SUMS`

The installer defaults to `Tanveer9830/Theam` and verifies the downloaded archive against `SHA256SUMS`. Set `ATYRO_REPO=owner/repo` only when installing from a fork or a different repository.

Change `PANEL_REF` in the workflows only when deliberately testing against another compatible Pterodactyl 2.0 tag or branch.
