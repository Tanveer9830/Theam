# ATYRO CLOUD — Pterodactyl 1.x adapter

The legacy adapter styles the existing Pterodactyl 1.x Blade layouts and React/Tailwind interface. It does not load the native 2.x extension or replace Panel authentication, permissions, APIs, routes, or server actions.

Verified targets are Pterodactyl 1.11.11 and 1.12.3. CI installs the adapter, repeats the install to check idempotency, then uninstalls it and verifies the original templates are restored. Other 1.x releases are not in the current compatibility matrix.

The adapter backs up the client and admin Blade files and any previous ATYRO stylesheet before patching. The state file points into a managed backup directory; the uninstaller refuses to restore a path outside it.

Prefer the version-detecting installer from the release bundle:

```bash
sudo bash install.sh --panel-dir /var/www/pterodactyl
```

The generation-specific installer is available for reviewed manual recovery:

```bash
sudo bash legacy-v1/install.sh /var/www/pterodactyl
sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl
```

The stylesheet carries the exact credit **MADE BY TANVEER**. Existing Panel security and backend behavior remain in control.
