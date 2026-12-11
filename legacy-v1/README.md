# ATYRO CLOUD — Pterodactyl 1.x adapter

This compatibility adapter styles the legacy Pterodactyl 1.x interface. It intentionally uses CSS over the existing Blade layouts and React/Tailwind UI; it does not try to load a Pterodactyl 2.x .pteroext package on 1.x.

- Target: Pterodactyl 1.11.x–1.x; verified against the supplied source ZIP's v1.12.3 changelog and CI-tested against official v1.15.3.
- Client/auth layout: resources/views/templates/wrapper.blade.php.
- AdminLTE layout: resources/views/layouts/admin.blade.php.
- Asset: public/atyro/legacy-v1.css.
- The installer backs up both Blade templates and any previous stylesheet before patching.
- Re-running the installer updates the stylesheet without stacking duplicate stylesheet tags.
- Uninstall restores the original templates and asset from the saved backup.

Install:

```bash
sudo bash legacy-v1/install.sh /var/www/pterodactyl
```

Uninstall:

```bash
sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl
```

The visible watermark says **Made by Tanveer**. Login, permissions, API calls, server actions and routes remain the Panel's own implementation.
