# Troubleshooting

- **Installer says no extension system:** the Panel is probably 1.x. Use the 1.x legacy adapter; do not try to install a `.pteroext` package on it.
- **Legacy installer says unsupported version:** it reads the first version in the Panel changelog and supports 1.11.x through the 1.x release line. The supplied source ZIP identifies its code line as v1.12.3.
- **Theme link is missing on 1.x:** check that `public/atyro/legacy-v1.css` exists and that the two Blade templates contain the ATYRO marker.
- **Legacy update did not change the look:** hard refresh the browser; rerunning the 1.x installer replaces the CSS without stacking another link.
- **Rollback on 1.x:** run `sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl`. It restores the backed-up client and admin templates.
- **2.x installer reports 404:** verify that the latest GitHub Release contains `atyro.pteroext` and `SHA256SUMS`.
- **2.x checksum verification fails:** do not bypass the check. Download the package and checksum file from the same release again.
- **CI failure:** check the relevant Actions job. Release publishing is blocked unless both the 2.x package checks and 1.x install/rollback tests pass.
