# Troubleshooting

- **Panel looks classic after install:** Admin → Themes, choose ATYRO CLOUD and use Preview for me or Activate. Check `php artisan p:theme:list`.
- **Something broke the page:** add `?safe_mode=1` to the URL, then run `php artisan p:theme:reset`.
- **Logo does not show:** upload PNG, JPEG, WebP or plain SVG in the theme settings.
- **Colours did not change:** hard refresh (Ctrl+F5); the browser may cache the old stylesheet.
- **Installer says no extension system:** the Panel is older than 2.0; ATYRO's extension installer requires Panel 2.0+.
- **Installer reports 404 or missing release assets:** inspect the repository Actions tab. Main-branch CI must pass; the release workflow then publishes both `atyro.pteroext` and `SHA256SUMS`. Do not rename either asset.
- **Checksum verification fails:** do not bypass the check. Download the package and `SHA256SUMS` from the same release again.
- **Source build cannot resolve the SDK:** run `npm ci` and `npm run sdk:testing` from the Pterodactyl Panel root. Do not run a nested npm install in the extension.
- **CI step fails:** inspect the failing Actions job log. A release is only published after the complete build, test, doctor and package workflow succeeds.
