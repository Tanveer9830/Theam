#!/usr/bin/env bash
# Restore only the ATYRO extension recorded in an installer backup.
# Usage: sudo bash scripts/rollback.sh /var/www/pterodactyl /path/to/atyro-backup.tar.gz
set -Eeuo pipefail
P="${1:?Usage: rollback.sh <panel-dir> <backup.tar.gz>}"
B="${2:?Pass the backup archive printed by get.sh as the second argument.}"
[[ -f "$P/artisan" ]] || { echo "Not a Pterodactyl directory: $P" >&2; exit 1; }
[[ -f "$B" ]] || { echo "Backup archive not found: $B" >&2; exit 1; }
command -v tar >/dev/null || { echo "tar is required." >&2; exit 1; }
command -v php >/dev/null || { echo "PHP is required." >&2; exit 1; }

# Reject archive paths and link entries before extracting anything. Only extensions/ is eligible.
TMP="$(mktemp -d)"
LIST="$TMP/archive-entries"
trap 'rm -rf "$TMP"' EXIT
if ! tar -tzf "$B" > "$LIST"; then
  echo "Backup archive is invalid. No files were changed." >&2
  exit 1
fi
while IFS= read -r entry; do
  [[ -n "$entry" ]] || continue
  [[ "$entry" != /* && "/$entry/" != *"/../"* && "/$entry/" != *"//"* ]] || {
    echo "Backup contains an unsafe path. No files were changed." >&2
    exit 1
  }
  case "$entry" in
    extensions|extensions/|extensions/*|ATYRO-BACKUP-META|ATYRO-BACKUP-META/)
      ;;
    *) echo "Backup contains an unexpected path: $entry. No files were changed." >&2; exit 1 ;;
  esac
done < "$LIST"
while IFS= read -r listing; do
  kind="${listing:0:1}"
  if [[ "$kind" == l || "$kind" == h ]]; then
    echo "Backup contains a symbolic or hard link. No files were changed." >&2
    exit 1
  fi
done < <(tar -tvzf "$B")

mkdir -p "$TMP/restore"
# Extract only ATYRO into a private staging directory; unrelated extensions are never restored.
tar -xzf "$B" -C "$TMP/restore" --no-same-owner --no-same-permissions -- extensions/atyro 2>/dev/null || true
META_INSTALLED=0
META_ENABLED=0
if tar -tzf "$B" | grep -qx 'ATYRO-BACKUP-META'; then
  tar -xzf "$B" -C "$TMP/restore" --no-same-owner --no-same-permissions -- ATYRO-BACKUP-META
  META_INSTALLED="$(sed -n 's/^installed=//p' "$TMP/restore/ATYRO-BACKUP-META")"
  META_ENABLED="$(sed -n 's/^enabled=//p' "$TMP/restore/ATYRO-BACKUP-META")"
  [[ "$META_INSTALLED" =~ ^[01]$ && "$META_ENABLED" =~ ^[01]$ ]] || { echo "Backup metadata is invalid." >&2; exit 1; }
elif [[ -d "$TMP/restore/extensions/atyro" ]]; then
  # Older ATYRO backups recorded every extension but not the prior enable state.
  META_INSTALLED=1
  META_ENABLED=-1
fi

OWNER="$(stat -c '%U' "$P/artisan")"
run() {
  if [[ "$(id -u)" -eq 0 && "$OWNER" != root ]]; then
    command -v sudo >/dev/null || { echo "sudo is required to run Artisan as $OWNER." >&2; return 1; }
    sudo -u "$OWNER" php "$P/artisan" "$@"
  else
    php "$P/artisan" "$@"
  fi
}
BEFORE_LIST="$(run p:extension:list)" || { echo "Could not inspect installed extensions. No files were changed." >&2; exit 1; }
CURRENT_INSTALLED=0
if printf '%s\n' "$BEFORE_LIST" | grep -Eq '^\|[[:space:]]*atyro[[:space:]]*\|'; then CURRENT_INSTALLED=1; fi

if [[ "$META_INSTALLED" -eq 1 ]]; then
  [[ -d "$TMP/restore/extensions/atyro" && -s "$TMP/restore/extensions/atyro/extension.json" ]] || {
    echo "Backup does not contain a valid ATYRO extension directory." >&2
    exit 1
  }
  echo "Restoring the backed-up ATYRO extension."
  if [[ "$META_ENABLED" -eq 1 ]]; then
    run p:extension:install "$TMP/restore/extensions/atyro" --replace --enable
  else
    run p:extension:install "$TMP/restore/extensions/atyro" --replace
    if [[ "$META_ENABLED" -eq 0 ]]; then run p:extension:disable atyro; fi
  fi
else
  if [[ "$CURRENT_INSTALLED" -eq 1 ]]; then
    echo "ATYRO was not installed before this backup; removing the current extension."
    if ! run p:extension:remove atyro; then
      echo "The extension could not be removed. If ATYRO is active, switch to another theme in Admin > Themes and retry." >&2
      echo "No other global theme was reset." >&2
      exit 1
    fi
  else
    echo "ATYRO was not installed before or after this backup; nothing to restore."
  fi
fi

AFTER_LIST="$(run p:extension:list)" || { echo "Rollback ran, but its final status could not be checked." >&2; exit 1; }
if [[ "$META_INSTALLED" -eq 1 ]]; then
  AFTER_ROW="$(printf '%s\n' "$AFTER_LIST" | grep -E '^\|[[:space:]]*atyro[[:space:]]*\|' || true)"
  [[ -n "$AFTER_ROW" ]] || { echo "Rollback verification failed: ATYRO is not listed." >&2; exit 1; }
  if [[ "$META_ENABLED" -eq 1 ]] && ! printf '%s\n' "$AFTER_ROW" | grep -qE '\|[[:space:]]*enabled[[:space:]]*\|'; then
    echo "Rollback verification failed: the previous enabled state was not restored." >&2
    exit 1
  fi
  if [[ "$META_ENABLED" -eq 0 ]] && printf '%s\n' "$AFTER_ROW" | grep -qE '\|[[:space:]]*enabled[[:space:]]*\|'; then
    echo "Rollback verification failed: ATYRO is still enabled." >&2
    exit 1
  fi
else
  if printf '%s\n' "$AFTER_LIST" | grep -Eq '^\|[[:space:]]*atyro[[:space:]]*\|'; then
    echo "Rollback verification failed: ATYRO is still listed." >&2
    exit 1
  fi
fi

echo "ATYRO rollback verified. Other Panel extensions were left untouched."
