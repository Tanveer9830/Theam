# Development and verification

Use a Pterodactyl Panel 2.0 checkout. From the Panel root:

```bash
composer install --no-dev --no-interaction
npm ci
npm run sdk:testing
```

Then place this theme at `extensions/atyro`, link the Panel SDK at `node_modules/@pterodactyl/sdk` to `packages/sdk`, and run from the extension directory:

```bash
npm run verify
npm run types
npm run typecheck
npm test
npm run build
php ../../artisan p:extension:doctor .
php ../../artisan p:extension:pack . --force --output=atyro.pteroext
unzip -t atyro.pteroext
sha256sum atyro.pteroext > SHA256SUMS
```

Do not run a nested `npm install` inside the extension; the Panel root already contains the frontend dependency tree, and the extension should resolve the same SDK version the Panel provides.

Node.js 22.12+ and PHP 8.3+ are required for the source build. Test the packed extension on a disposable Panel before production use.

## Manual test checklist

- [ ] Install and enable on a disposable Pterodactyl 2.0 Panel.
- [ ] Preview for me before global activation.
- [ ] Verify sign-in, password reset, two-factor authentication and password managers.
- [ ] Check desktop navigation and rail toggle.
- [ ] Check mobile drawer, Escape close, and horizontal overflow.
- [ ] Verify dashboard search, pagination, server cards and permission-aware power controls.
- [ ] Verify CPU/RAM/disk values reflect Panel metrics and hide when unavailable.
- [ ] Test branding, colours, logo, background, AMOLED and effects settings.
- [ ] Check dark and light schemes.
- [ ] Check console, files, databases and account pages.
- [ ] Verify `?safe_mode=1` loads classic.
