# ATYRO Game Add-ons

This optional extension for the CI-verified Pterodactyl 2.0 release adds an **Add-ons** page to server navigation and a shortcut below the server console. It installs Paper-family Minecraft plugins and imports one FiveM resource ZIP through the signed Pterodactyl file API.

The extension package includes a custom ATYRO game mark (`icon.png`) for the Panel's extension listing. The installer screen and public preview use the same image.

## Install

Download `atyro-installer.pteroext` and `SHA256SUMS` from the [ATYRO release page](https://github.com/Tanveer9830/Theam/releases/latest). Verify the checksum, then run from the Panel directory as its service account:

```bash
sha256sum --check --ignore-missing SHA256SUMS
php artisan p:extension:install /path/to/atyro-installer.pteroext --enable
```

The extension is separate from the ATYRO theme package and targets the CI-verified Pterodactyl 2.0 release. Users need file read and file create permissions; FiveM extraction additionally needs file archive permission. Panel permission checks remain authoritative.

## Minecraft

The catalog is proxied through the extension backend and limited to Paper-category projects from Modrinth. Search or use the starter picks LuckPerms, EssentialsX, and ViaVersion. Select the server software and exact game version, choose a compatible release, and confirm its destination in `/plugins`.

The extension downloads only from Modrinth's HTTPS CDN, checks the byte count and published SHA-512 before upload, refuses to overwrite an existing filename, then confirms the file appears in the Panel listing. It does not install dependencies automatically or restart the server. Review the publisher, license, compatibility notes, and dependencies.

## FiveM

Choose a ZIP from a creator you trust. The browser importer checks for one top-level resource folder containing `fxmanifest.lua` or `__resource.lua`, rejects unsafe paths and symbolic links, and limits the archive to 50 MB and 250 MB expanded. It checks for an existing resource name, uploads through the Panel's signed upload URL, and asks the Panel to decompress under `/resources/[atyro]`.

Review the manifest and resource files in the Panel before starting it. The archive remains in `/resources/[atyro]` for inspection or cleanup. The extension displays an `ensure <resource>` line but never edits `server.cfg`, starts the resource, or fetches paid Cfx assets. Follow the resource creator's license and escrow requirements.

## Build

The Panel SDK is a peer dependency. CI copies this directory into a Pterodactyl source checkout, links the Panel SDK, runs TypeScript and Vite builds, runs `p:extension:doctor`, and packs the `.pteroext` artifact.
