# Frequently asked questions

**Can I change colours without editing source?** Yes. On Pterodactyl 2.0.0, open Admin → Themes → ATYRO CLOUD → Settings.

**Does the theme handle login, permissions, console, or files?** No. It styles the Panel. Pterodactyl continues to implement those features and enforce permissions. The optional game add-on extension uses the Panel's existing file API and permissions when you install it separately.

**Is the browser preview live?** No. It uses fictional names, metrics, status, and sample console output. Buttons do not contact a Panel.

**Can I install Minecraft plugins or FiveM resources?** The optional Pterodactyl 2.0 add-on extension can install compatible Modrinth Paper plugins and import a trusted FiveM resource ZIP. It does not modify `server.cfg` or install dependencies automatically.

**Does it work on Pterodactyl 1.11?** CI verifies 1.11.11 and 1.12.3 with the legacy adapter. Other 1.x point releases are not in the verified matrix yet.

**Does it work on Pterodactyl 2.0.6?** No 2.0.6 release is listed by the official project at this time. The native theme is verified against 2.0.0 only.

**How do I go back?** Use `legacy-v1/uninstall.sh` on the verified 1.x targets. On 2.x, use `scripts/rollback.sh` with the backup path printed by the installer. To remove the theme, use `scripts/uninstall.sh`; if it is active, switch to another theme first. To remove the game add-on, run `php artisan p:extension:remove atyro-installer` as the Panel service account.
