#!/usr/bin/env bash
# Small, dependency-free terminal UI shared by the release installer scripts.

ATYRO_TTY=0
ATYRO_RED=''
ATYRO_RESET=''
ATYRO_SELECTED=0
if [[ -t 0 && -t 1 ]]; then
  ATYRO_TTY=1
  if [[ -z "${NO_COLOR:-}" && "${TERM:-dumb}" != dumb ]]; then
    ATYRO_RED=$'\033[31m'
    ATYRO_RESET=$'\033[0m'
  fi
fi

atyro_brand() {
  printf '%s\n' \
    '    /\_/\\' \
    '   / ATYRO \\' \
    '  / CLOUD   \' \
    ' /___________\\' \
    '' \
    '      ATYRO CLOUD' \
    '      MADE BY TANVEER' \
    '────────────────────────────────────────────'
}

atyro_render_menu() {
  local title="$1" selected="$2"
  shift 2
  local options=("$@") index=0

  if [[ "$ATYRO_TTY" -eq 1 && "${TERM:-dumb}" != dumb ]]; then
    printf '\033[H\033[2J'
  else
    printf '\n'
  fi
  atyro_brand
  printf '\n  %s\n\n' "$title"
  for option in "${options[@]}"; do
    if [[ "$index" -eq "$selected" ]]; then
      printf '  %s> %s%s\n' "$ATYRO_RED" "$option" "$ATYRO_RESET"
    else
      printf '    %s\n' "$option"
    fi
    ((index += 1))
  done
  printf '\n  Use ↑/↓ or Tab, then Enter. Escape cancels.\n'
}

atyro_select_menu() {
  local title="$1" key sequence original_stty index
  shift
  local options=("$@")
  (( ${#options[@]} > 0 )) || { echo "ATYRO installer menu has no options." >&2; return 2; }
  ATYRO_SELECTED=0

  if [[ "$ATYRO_TTY" -ne 1 ]]; then
    printf '%s\n' "$title"
    for index in "${!options[@]}"; do printf '  %d) %s\n' "$((index + 1))" "${options[$index]}"; done
    printf 'Select 1-%d (or press Enter to cancel): ' "${#options[@]}"
    read -r ATYRO_SELECTED || return 1
    [[ "$ATYRO_SELECTED" =~ ^[0-9]+$ ]] || return 1
    (( ATYRO_SELECTED >= 1 && ATYRO_SELECTED <= ${#options[@]} )) || return 1
    ATYRO_SELECTED=$((ATYRO_SELECTED - 1))
    return 0
  fi

  original_stty="$(stty -g < /dev/tty)" || return 1
  stty -echo -icanon min 1 time 0 < /dev/tty
  trap 'stty "$original_stty" < /dev/tty 2>/dev/null || true; printf "\\n"; exit 130' INT TERM
  ATYRO_RESIZED=0
  trap 'ATYRO_RESIZED=1' WINCH
  while :; do
    atyro_render_menu "$title" "$ATYRO_SELECTED" "${options[@]}"
    key=''
    if ! IFS= read -r -s -n 1 key < /dev/tty; then
      if [[ "$ATYRO_RESIZED" -eq 1 ]]; then ATYRO_RESIZED=0; continue; fi
      stty "$original_stty" < /dev/tty
      trap - INT TERM WINCH
      return 1
    fi
    if [[ "$ATYRO_RESIZED" -eq 1 ]]; then ATYRO_RESIZED=0; continue; fi
    case "$key" in
      ''|$'\n'|$'\r') stty "$original_stty" < /dev/tty; trap - INT TERM WINCH; return 0 ;;
      $'\t') ATYRO_SELECTED=$(( (ATYRO_SELECTED + 1) % ${#options[@]} )) ;;
      $'\e')
        sequence=''
        IFS= read -r -s -n 2 -t 0.12 sequence < /dev/tty || true
        case "$sequence" in
          '[A') ATYRO_SELECTED=$(( (ATYRO_SELECTED + ${#options[@]} - 1) % ${#options[@]} )) ;;
          '[B') ATYRO_SELECTED=$(( (ATYRO_SELECTED + 1) % ${#options[@]} )) ;;
          *) stty "$original_stty" < /dev/tty; trap - INT TERM WINCH; return 1 ;;
        esac
        ;;
      q|Q) stty "$original_stty" < /dev/tty; trap - INT TERM WINCH; return 1 ;;
    esac
  done
}

atyro_confirm_summary() {
  local panel_version="$1" package="$2" backup="$3" key original_stty
  printf '\n  INSTALLATION SUMMARY\n'
  printf '  Product       : ATYRO CLOUD\n'
  printf '  Creator       : TANVEER\n'
  printf '  Panel version : %s\n' "$panel_version"
  printf '  Theme package : %s\n' "$package"
  printf '  Backup        : %s\n' "$backup"
  printf '\n  Press Enter to install. Press Escape to cancel.\n'
  if [[ "$ATYRO_TTY" -ne 1 ]]; then
    [[ "${ATYRO_YES:-0}" == 1 ]] || { echo "Use --yes with --non-interactive to confirm." >&2; return 1; }
    return 0
  fi

  original_stty="$(stty -g < /dev/tty)" || return 1
  stty -echo -icanon min 1 time 0 < /dev/tty
  trap 'stty "$original_stty" < /dev/tty 2>/dev/null || true; printf "\\n"; exit 130' INT TERM
  IFS= read -r -s -n 1 key < /dev/tty || key=''
  stty "$original_stty" < /dev/tty
  trap - INT TERM
  [[ -z "$key" || "$key" == $'\n' || "$key" == $'\r' ]]
}
