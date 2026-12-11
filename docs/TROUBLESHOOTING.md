# Troubleshooting
- **Panel looks classic after install**: Admin > Themes, choose ATYRO CLOUD and Activate (or "Preview for me"). Check `php artisan p:theme:list`.
- **Something broke the page**: add `?safe_mode=1` to the URL, then `php artisan p:theme:reset`.
- **Logo does not show**: upload it in the theme settings (PNG, JPEG, WebP or plain SVG, 10 MB max).
- **Colours did not change**: hard refresh (Ctrl+F5); settings apply instantly but the browser may cache the old stylesheet.
- **`get.sh` says no extension system**: the panel is older than 2.0; use the 1.11 package instead.
- **CI step red**: copy the failing step's log to the author; most failures are one-line fixes.
