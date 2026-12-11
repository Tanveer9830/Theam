# Troubleshooting

- **MariaDB socket error / Error 2002:** the database server is not running or the installer cannot reach its local socket. On a real supported VPS, check `systemctl status mariadb` or `service mariadb status`, then review the database setup. In GitHub Codespaces or a restricted container, systemd and MariaDB services may not be available; use a real VPS for Panel installation.
- **Installer says no Panel found:** the combined installer checks `PANEL_DIR` (default `/var/www/pterodactyl`). Complete the Panel installation first or set `PANEL_DIR` to the actual installed Panel path.
- **Installer says unrecognized Panel layout:** confirm that the path contains the Panel `artisan` file and matches a supported 1.x or 2.x structure.
- **No extension system:** the Panel is probably 1.x. The 2.x `.pteroext` package is not compatible; the combined installer uses the legacy adapter instead.
- **2.x installer reports 404:** verify that the latest GitHub Release contains `atyro.pteroext` and `SHA256SUMS`.
- **1.x release download/checksum fails:** wait for the main-branch CI and release workflow to finish successfully. Do not bypass checksum verification.
- **Legacy update did not change the look:** hard refresh the browser; rerunning the 1.x installer replaces the stylesheet without stacking duplicate links.
- **Rollback on 1.x:** run `sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl`; it restores the backed-up client and admin templates.
- **Rollback on 2.x:** run `php artisan p:theme:reset` and `php artisan p:extension:remove atyro`.
