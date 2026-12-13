#!/usr/bin/env bash
# Detect the Panel version from its own changelog and allow only CI-verified layouts.

atyro_detect_panel() {
  local panel_dir="$1" version
  [[ -f "$panel_dir/artisan" ]] || { echo "Not a Pterodactyl Panel directory: $panel_dir" >&2; return 1; }
  [[ -r "$panel_dir/CHANGELOG.md" ]] || { echo "Panel CHANGELOG.md is missing; refusing to guess its version." >&2; return 1; }
  version="$(sed -nE '/^## v[0-9]+\.[0-9]+\.[0-9]+$/ { s/^## v//; p; q; }' "$panel_dir/CHANGELOG.md")"
  [[ -n "$version" ]] || { echo "Could not read the Panel version from CHANGELOG.md; refusing to guess." >&2; return 1; }

  case "$version" in
    1.11.11|1.12.3)
      [[ -f "$panel_dir/resources/views/templates/wrapper.blade.php" && -f "$panel_dir/resources/views/layouts/admin.blade.php" ]] || {
        echo "Panel $version is missing the tested Pterodactyl 1.x layouts." >&2
        return 1
      }
      printf '%s\tlegacy-v1\n' "$version"
      ;;
    2.0.0)
      [[ -f "$panel_dir/app/Console/Commands/Extensions/InstallCommand.php" ]] || {
        echo "Panel $version does not expose the tested Pterodactyl 2.x extension installer." >&2
        return 1
      }
      printf '%s\tnative-v2\n' "$version"
      ;;
    *)
      echo "Panel $version is not in ATYRO's verified compatibility matrix." >&2
      echo "Verified versions: 1.11.11, 1.12.3, and 2.0.0. No files were changed." >&2
      return 1
      ;;
  esac
}

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
  [[ "$#" -eq 1 ]] || { echo "Usage: panel-compat.sh <panel-directory>" >&2; exit 2; }
  atyro_detect_panel "$1"
fi
