# Security notes

- ATYRO is a theme, not a replacement Panel. It leaves authentication, authorization, APIs, routes, console transport, and file operations to Pterodactyl.
- The public preview contains fictional data and has no API client or credentials. Console commands and install actions are never sent from it.
- The installer does not download or execute the community-maintained Panel installer. It modifies only an existing Panel with a version checked against the verified matrix.
- The native package is checked against the release `SHA256SUMS`, validated by `p:extension:doctor`, backed up, installed through Pterodactyl, and verified through `p:extension:list`.
- Checksums published in the same release provide file integrity checks. They are not independent publisher signatures.
- Rollback validates the archive paths and links, stages extraction in a temporary directory, and restores only `extensions/atyro` through Artisan. Other extensions are left untouched.
- The legacy adapter backs up the client and admin Blade templates and stylesheet before modification. The uninstaller only accepts backups in its managed directory.
- The add-on extension checks server file permissions, uses the Panel's signed upload URL, refuses to overwrite an existing Minecraft JAR or FiveM resource folder, and verifies Modrinth JAR SHA-512 values before upload.
- The FiveM browser import flow checks that a ZIP contains one resource folder and rejects traversal paths, symbolic links, encrypted/ZIP64 archives, and expansion over 250 MB before asking the Panel to unpack it. Treat those checks as input guardrails and review the archive, trusted source, license, and code before starting an imported resource. `server.cfg` is unchanged.
- The extension uses React text escaping, restricts catalog downloads to Modrinth's HTTPS CDN, and does not introduce a separate login or API key.

Review the source and release before running scripts as root. Back up the Panel database separately before extension updates; Panel migrations, if added in a future release, need their own database recovery plan.
