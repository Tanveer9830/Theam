# Development and verification checklist

## Automated checks (from `panel/extensions/atyro`)

The Panel root must have its frontend dependencies installed and its SDK test runtime generated first:

```bash
cd /path/to/pterodactyl-panel
composer install --no-dev --no-interaction
npm ci
npm run sdk:testing

cd extensions/atyro
npm install
npm run types
npm run typecheck
npm test
npm run build
php ../../artisan p:extension:doctor .
php ../../artisan p:extension:pack . --force --output=atyro.pteroext
unzip -t atyro.pteroext
```

Node.js 22.12+ is required by the Panel 2.0 frontend toolchain. `npm run types` uses the Panel command to generate TypeScript types for declared theme settings.

## Manual dev-Panel checklist

- [ ] Install and enable the package on a disposable Pterodactyl 2.0 Panel.
- [ ] Admin → Themes lists ATYRO CLOUD; use “Preview for me” before global activation.
- [ ] Sign-in, password reset, two-factor authentication and password managers still work.
- [ ] Desktop sidebar links and rail toggle work.
- [ ] Mobile drawer opens/closes, Escape closes it, and there is no horizontal overflow.
- [ ] Dashboard search, pagination, server cards and power controls work with real Panel data.
- [ ] CPU/RAM/disk usage reflects Panel-supplied metrics and hides cleanly when unavailable.
- [ ] Settings changes for colours, logo, sign-in background, AMOLED and effects apply after reload.
- [ ] Dark and light schemes remain legible.
- [ ] Server console, files, databases and account pages remain usable.
- [ ] `?safe_mode=1` loads classic.
