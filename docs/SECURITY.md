# Security
- No PHP, routes, controllers or file handling are added: settings, validation and uploads are the panel's own theme-settings system.
- The theme never replaces the login form, so CSRF, captcha, 2FA and password handling stay in the engine.
- Admin-typed links are filtered in `src/safeUrl.ts` (http/https and mailto only); all text renders through React escaping.
- Fonts are system fonts; the theme makes no external requests.
- If the theme throws, the panel falls back to classic; `?safe_mode=1` bypasses all extensions.
