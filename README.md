# MC Structure Transfer

A cross-platform PWA starter for a Minecraft Bedrock structure transfer website.

## Included now
- Responsive interface for phones, tablets, and desktops.
- PWA manifest and service worker for installation and offline interface caching.
- File picker and drag-and-drop selection for `.mcworld`, `.mcworld.zip`, `.zip`, and `.mcstructure`.
- Basic file-type recognition.

## Not implemented yet
This is a starter shell, not a working structure extractor or pack generator. It does **not** currently:
- Decode Bedrock LevelDB records.
- Discover or extract structures from `.mcworld` backups.
- Decode `.mcstructure` contents.
- Preserve entities, command blocks, containers, or other block-entity data.
- Generate `.mcaddon` / `.mcpack` files or `.mcfunction` files.

Do not treat a successful file selection as successful extraction.

## Run locally
Because service workers require HTTPS or localhost, serve this folder through a local web server. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish
Upload the contents of this folder to a GitHub repository and enable GitHub Pages. GitHub Pages provides HTTPS, which is required for PWA service workers on public hosting.

## Next engineering milestone
Integrate and test a browser-compatible Bedrock LevelDB reader against real `.mcworld` backups from the target Bedrock versions. Then implement structure-record discovery and extraction before writing the pack generator.
