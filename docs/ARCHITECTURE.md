# ATYRO CLOUD architecture

ATYRO CLOUD is a theme extension (`type: "theme"`) for the Pterodactyl 2.0 theme system. The Panel loads `dist/client.js` and `dist/theme.css`. Game installers live in a separate `atyro-installer` extension so theme users do not receive new server write behavior unless they install that package separately.

- **Tokens and styles** (`src/styles/*.css`): color, backgrounds, surfaces, motion, and responsive rules.
- **Skins** (`src/skins/*.ts`): compatible panel components restyled without changing their behavior.
- **Views** (`src/views/*.tsx`): app shell, sign-in, dashboard, server cards, and resource view.
- **Components and helpers** (`src/components/*`, `src/lib/*`): reusable UI and tested pure functions.
- **Legacy adapter** (`legacy-v1/`): CSS and reversible Blade links for the verified Pterodactyl 1.11.11 and 1.15.3 snapshots.
- **Browser preview** (`preview/`): standalone responsive client/admin mock with fictional data and no Panel API connection.
- **Game add-on extension** (`extensions/atyro-installer/`): Panel-native server screen and console link, Modrinth Paper catalog proxy, SHA-512 checked JAR upload, and a FiveM ZIP importer using the Panel file API and permissions.

Panel authentication, authorization, routes, WebSocket console, file operations, and administrative actions remain Pterodactyl's responsibility. The add-on extension uses authenticated extension routes and native signed file uploads. Compatibility is checked by the GitHub workflow, not inferred from the preview.
