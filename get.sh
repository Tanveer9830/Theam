#!/usr/bin/env bash
# Install the verified ATYRO native theme package on Pterodactyl 2.0.0.
# Usage: sudo bash get.sh /var/www/pterodactyl [--activate] [--yes]
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/scripts/installer-ui.sh"
source "$SCRIPT_DIR/scripts/panel-compat.sh"
[[ "${ATYRO_BRAND_SHOWN:-0}" == 1 ]] || atyro_brand

P="${1:-/var/www/pterodactyl}"
[[ "$#" -eq 0 ]] || shift
ACTIVATE=0
YES=0
for arg in "$@"; do
  case "$arg" in
    --activate) ACTIVATE=1 ;;
    --yes) YES=1 ;;
    *) echo "Unknown option: $arg" >&2; exit 2 ;;
  esac
done

[[ -d "$P" ]] || { echo "Panel directory not found: $P" >&2; exit 1; }
P="$(cd -- "$P" && pwd)"
compatibility="$(atyro_detect_panel "$P")" || exit 1
read -r PANEL_VERSION FAMILY <<<"${compatibility//$'\t'/ }"
[[ "$FAMILY" == native-v2 ]] || { echo "The native theme installer requires a verified Pterodactyl 2.x Panel." >&2; exit 1; }

REPO="${ATYRO_REPO:-Tanveer9830/Theme}"
TAG="${ATYRO_TAG:-latest}"
[[ "$REPO" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || { echo "Invalid ATYRO_REPO: $REPO" >&2; exit 1; }
for command in curl php sha256sum unzip stat tar grep sed mktemp; do
  command -v "$command" >/dev/null || { echo "$command is required." >&2; exit 1; }
done

if [[ "$TAG" == latest ]]; then
  BASE="https://github.com/$REPO/releases/latest/download"
else
  [[ "$TAG" =~ ^v?[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "ATYRO_TAG must be latest or a version tag such as v1.1.2." >&2; exit 1; }
  [[ "$TAG" == v* ]] || TAG="v$TAG"
  BASE="https://github.com/$REPO/releases/download/$TAG"
fi

TMP="$(mktemp -d)"
INSTALL_ATTEMPTED=0
cleanup() {
  local status=$?
  trap - EXIT
  if [[ "$status" -ne 0 && "$INSTALL_ATTEMPTED" -eq 1 ]]; then
    echo "Install did not verify. Attempting to restore the previous ATYRO state..." >&2
    if [[ -f "$BACKUP" && -f "$SCRIPT_DIR/scripts/rollback.sh" ]] && bash "$SCRIPT_DIR/scripts/rollback.sh" "$P" "$BACKUP"; then
      echo "Previous ATYRO state restored from $BACKUP." >&2
    else
      echo "Automatic restore did not finish. Keep $BACKUP and run the documented rollback command." >&2
    fi
  fi
  rm -rf "$TMP"
  exit "$status"
}
trap cleanup EXIT
chmod 755 "$TMP"
PACKAGE="$TMP/atyro.pteroext"
printf 'Downloading ATYRO CLOUD package from %s\n' "$BASE"
curl --fail --location --silent --show-error --retry 2 --retry-delay 1 "$BASE/atyro.pteroext" -o "$PACKAGE"
curl --fail --location --silent --show-error --retry 2 --retry-delay 1 "$BASE/SHA256SUMS" -o "$TMP/SHA256SUMS"
grep -E '^[A-Fa-f0-9]{64}[[:space:]]+atyro\.pteroext$' "$TMP/SHA256SUMS" > "$TMP/ATYRO-CHECKSUM" || {
  echo "The release checksum file does not contain atyro.pteroext. Refusing to install." >&2
  exit 1
}
(cd "$TMP" && sha256sum --check --strict ATYRO-CHECKSUM)
unzip -t "$PACKAGE" >/dev/null || { echo "The downloaded ATYRO package is not a valid archive." >&2; exit 1; }

mkdir -p "$TMP/package"
chmod 755 "$TMP/package"
unzip -q "$PACKAGE" -d "$TMP/package"
PACKAGE_META="$TMP/package/extension.json"
[[ -s "$PACKAGE_META" ]] || { echo "Package is missing extension.json." >&2; exit 1; }
PACKAGE_VERSION="$(php -r '$m=json_decode(file_get_contents($argv[1]), true); if (!is_array($m) || ($m["id"] ?? "") !== "atyro" || !preg_match("/^[0-9]+\\.[0-9]+\\.[0-9]+$/", $m["version"] ?? "")) { exit(1); } echo $m["version"];' "$PACKAGE_META")" || {
  echo "Package manifest is invalid or does not identify ATYRO. Refusing to install." >&2
  exit 1
}

OWNER="$(stat -c '%U' "$P/artisan")"
run() {
  if [[ "$(id -u)" -eq 0 && "$OWNER" != root ]]; then
    command -v sudo >/dev/null || { echo "sudo is required to run Artisan as $OWNER." >&2; return 1; }
    sudo -u "$OWNER" php "$P/artisan" "$@"
  else
    php "$P/artisan" "$@"
  fi
}

BACKUP_DIR="${ATYRO_BACKUP_DIR:-$P/storage/app/atyro-backups}"
if [[ "${ATYRO_CONFIRMED:-0}" != 1 ]]; then
  if [[ "$ATYRO_TTY" -eq 0 && "$YES" -ne 1 ]]; then
    echo "Use --yes to confirm installation without a terminal." >&2
    exit 2
  fi
  ATYRO_YES="$YES" atyro_confirm_summary "$PANEL_VERSION" "ATYRO CLOUD $PACKAGE_VERSION (.pteroext)" "$BACKUP_DIR (enabled)" || {
    echo "Installation cancelled. No Panel files were changed."
    exit 0
  }
fi

mkdir -p "$BACKUP_DIR" "$TMP/backup/extensions"
chmod 700 "$BACKUP_DIR"
BEFORE_LIST="$(run p:extension:list)" || { echo "Could not inspect installed extensions; no changes made." >&2; exit 1; }
INSTALLED_BEFORE=0
ENABLED_BEFORE=0
if printf '%s\n' "$BEFORE_LIST" | grep -Eq '^\|[[:space:]]*atyro[[:space:]]*\|'; then
  INSTALLED_BEFORE=1
  printf '%s\n' "$BEFORE_LIST" | grep -E '^\|[[:space:]]*atyro[[:space:]]*\|' | grep -qE '\|[[:space:]]*enabled[[:space:]]*\|' && ENABLED_BEFORE=1
fi
if [[ -d "$P/extensions/atyro" ]]; then
  cp -a "$P/extensions/atyro" "$TMP/backup/extensions/"
fi
printf 'installed=%s\nenabled=%s\n' "$INSTALLED_BEFORE" "$ENABLED_BEFORE" > "$TMP/backup/ATYRO-BACKUP-META"
BACKUP="$(mktemp --suffix=.tar.gz "$BACKUP_DIR/atyro-XXXXXXXX")"
tar -czf "$BACKUP" -C "$TMP/backup" extensions ATYRO-BACKUP-META
chmod 600 "$BACKUP"
echo "Backup saved to: $BACKUP"

if ! run p:extension:doctor "$TMP/package"; then
  echo "Package validation failed. The Panel was not changed." >&2
  exit 1
fi
echo "Installing ATYRO CLOUD $PACKAGE_VERSION..."
if ! run p:extension:install "$PACKAGE" --enable --replace; then
  echo "Pterodactyl rejected the extension update. Its installer preserves the prior extension state." >&2
  echo "The backup is available at $BACKUP if you need to inspect or restore it." >&2
  exit 1
fi

if ! AFTER_LIST="$(run p:extension:list)"; then
  echo "Installation command finished, but extension verification could not run." >&2
  echo "The backup is available at $BACKUP." >&2
  exit 1
fi
AFTER_ROW="$(printf '%s\n' "$AFTER_LIST" | grep -E '^\|[[:space:]]*atyro[[:space:]]*\|' || true)"
if [[ -z "$AFTER_ROW" ]] || ! printf '%s\n' "$AFTER_ROW" | grep -qE '\|[[:space:]]*enabled[[:space:]]*\|'; then
  INSTALL_ATTEMPTED=1
  echo "ATYRO did not appear as enabled in p:extension:list after installation." >&2
  echo "The backup is available at $BACKUP." >&2
  exit 1
fi

if [[ "$ACTIVATE" -eq 1 ]]; then
  # Theme activation changes a global Panel setting. If its command returns an
  # error, leave the installed package and current theme alone for an admin to
  # inspect instead of resetting a possibly unrelated theme during cleanup.
  if ! run p:theme:activate atyro; then
    echo "ATYRO is installed and enabled, but global theme activation did not complete." >&2
    echo "Review Admin > Themes before retrying. The previous global theme was not reset." >&2
    exit 1
  fi
fi

echo "ATYRO CLOUD $PACKAGE_VERSION installed and verified for Panel $PANEL_VERSION."
echo "Theme status:"
printf '%s\n' "$AFTER_ROW"
echo "Backup: $BACKUP"
echo "To restore the previous ATYRO state: sudo bash $SCRIPT_DIR/scripts/rollback.sh '$P' '$BACKUP'"
