# Development and verification

The native extension uses Pterodactyl 2.0's SDK. From a Pterodactyl v2.0.0 source checkout, install the Panel's PHP and frontend dependencies, run `npm run sdk:testing`, place ATYRO at `extensions/atyro`, link `node_modules/@pterodactyl/sdk` to `packages/sdk`, then run the checks from the extension directory:

```bash
npm run verify
npm run types
npm run typecheck
npm test
npm run build
php ../../artisan p:extension:doctor .
php ../../artisan p:extension:pack . --force --output=atyro.pteroext
unzip -t atyro.pteroext
```

The separate game add-on extension is built and packaged in the CI workflow from `extensions/atyro-installer/`. It shares the Panel checkout's SDK and dependency tree, then runs `npm run typecheck`, `npm run build`, `p:extension:doctor`, and `p:extension:pack`.

Node.js 22.12+ and PHP 8.3+ are required for the native build. Use the Panel's dependency tree; do not create a second dependency installation inside the extension.

CI tests the legacy adapter separately on Pterodactyl v1.11.11 and v1.12.3. Manual checks on a disposable Panel are still needed for visual behavior and interactions.

## Manual review checklist

- [ ] Review the browser preview at 320px, 390px, 768px, laptop width, and desktop width; check for horizontal scrolling and clipped controls.
- [ ] On iOS Safari, check safe-area spacing, input focus zoom, file selection, and touch targets; check the same flows in macOS Safari and a Windows browser.
- [ ] Confirm the sample-data label is visible and each preview-only control is clearly described.
- [ ] Install the native package on a disposable 2.0.0 Panel, preview it, then activate it.
- [ ] Test sign-in, password reset, two-factor authentication, and password managers.
- [ ] Check sidebar navigation, mobile drawer, touch targets, focus visibility, and reduced motion.
- [ ] Check server search, pagination, cards, and permission-aware power controls.
- [ ] Verify resource values against Panel metrics.
- [ ] Review branding, color schemes, logo, background, and effects settings.
- [ ] Check console, files, databases, and account pages.
- [ ] Verify `?safe_mode=1` loads classic.
- [ ] Use the update and rollback flow on a disposable 2.0.0 Panel.
- [ ] On a disposable server, verify a Paper plugin install and SHA-512 failure handling.
- [ ] On a disposable FiveM server, import a reviewed resource ZIP and confirm `server.cfg` remains unchanged.

The automated compatibility matrix does not include Pterodactyl 2.0.6 or every 1.x patch release.
