# Updating
Theme: run `get.sh` again (it replaces the old version and backs up first). Panel: after a 2.x panel update, run `php artisan p:extension:doctor extensions/atyro` on a dev copy; the SDK `requires` range in `extension.json` is `>=2.0.0 <3.0`. Settings are stored by the panel and survive both.
