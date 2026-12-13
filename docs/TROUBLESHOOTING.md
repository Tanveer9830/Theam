# Troubleshooting

- **Panel version is unsupported or unknown:** the installer reads `CHANGELOG.md` and stops if the version is not in the CI-verified matrix. Do not set an override to bypass the check. Current verified versions are 1.11.11, 1.12.3, and 2.0.0.
- **The brief names Pterodactyl 2.0.6:** that version is not listed on the official Pterodactyl releases page as of this documentation update. The native extension is verified against 2.0.0; no 2.0.6 claim is made.
- **Panel directory not found:** install Pterodactyl first, then pass its path with `--panel-dir`. ATYRO does not install Pterodactyl or Wings.
- **Extension package is missing or checksum fails:** wait until the release workflow finishes successfully. Do not skip checksum verification or use a package from a different tag.
- **Extension doctor reports a problem:** stop. The package was checked before installation, so no Panel files should have changed. Review the real doctor output and use a release for a verified Panel version.
- **Install or activation fails:** Pterodactyl restores its previous extension on failure. The installer keeps the ATYRO backup and attempts to restore it if post-install verification fails. Check the output for the backup path and rollback result.
- **Rollback on 2.x:** run `sudo bash scripts/rollback.sh <panel-directory> <backup-archive>`. It restores only ATYRO and confirms the extension state afterward.
- **Rollback on 1.x:** run `sudo bash legacy-v1/uninstall.sh /var/www/pterodactyl`. It restores the saved client/admin templates and prior stylesheet.
- **Legacy theme looks unchanged:** hard refresh the browser after installing. Re-running the adapter updates the stylesheet without adding duplicate Blade links.
- **Preview shows names, statuses, or logs:** these are labelled sample content for visual review. Preview buttons do not send server commands or call a Panel API.
- **Add-ons is not visible:** the server page is shown to users with at least one listed file permission. Installing Minecraft needs file read and file create permission; FiveM ZIP extraction also needs file archive permission.
- **Minecraft release is unavailable:** choose the exact loader and Minecraft version used by the server. The catalog only returns versions published for that combination.
- **FiveM archive upload or extraction failed:** check the server's file create and file archive permissions, then inspect `/resources/[atyro]` in Files before retrying. An uploaded archive may remain there after an extraction error.
