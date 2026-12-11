# Architecture
ATYRO is a **theme extension** (`type: "theme"`) for the Pterodactyl 2.0 theme system. The panel loads `dist/client.js` (views and skins) and `dist/theme.css` (tokens and styles). Nothing on the server side is modified: no PHP, routes, migrations or controllers.

Layers, from lightest to heaviest, all in this package:
1. **Tokens and CSS** (`src/styles/*.css`): colours, background, grain, utilities. Settings from Admin > Themes become CSS variables (`--atyro-primary`) and attributes (`data-atyro-glow`).
2. **Skins** (`src/skins/*.ts`): Button, Card, ListRow, DropdownMenu, Tooltip, Dialog restyled without changing behaviour.
3. **Views** (`src/views/*.tsx`): app shell, sign-in layout, dashboard grid, server card, server stats. Each is composed from `src/components/*`.
4. **Pure helpers** (`src/lib/*.ts`, `src/safeUrl.ts`): small, dependency-free, unit-tested.

Anything not overridden stays classic, and a throwing view falls back to classic automatically.
