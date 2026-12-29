# Christmas Decorations for Sharkord

<p align="center">
  <img src="assets/logo.png" width="96" alt="Christmas Decorations logo" />
</p>

Festive UI overlay for Sharkord (`v0.0.35`, Plugin SDK v3): falling snow, a top garland with twinkling lights, frosted screen corners, and Santa hats on avatars — with per-user settings so every member can turn effects on or off individually.

## Features

- **Falling snow** rendered on a lightweight `canvas` overlay (`prefers-reduced-motion` aware).
- **Top garland** with glowing multi-color bulbs and gentle twinkle animation.
- **Frosted edges & corners** with crystalline SVG patterns.
- **Santa hats** positioned over member list and voice card avatars (`MEMBER_LIST_ITEM` and `VOICE_USER_CARD` slots).
- **Per-user settings** in **User Settings → Christmas Decorations** (`USER_SETTINGS` slot):
  - Master toggle to disable or enable all decorations at once (individual choices are preserved).
  - Independent toggles for **Santa hats**, **Snow**, **Frost pattern**, and **Garland**.
  - Saved per account on the server via Sharkord's built-in `useUserData` API (no extra server storage setup).
  - Changes apply live without reloading; disabled effects completely stop their timers, observers, and canvas loops.
  - Localized in Russian and English based on the client interface language.

## Compatibility

- Target: Sharkord `v0.0.35`, Plugin SDK v3 (`sdkVersion: 3`).
- Slots used: `TOPBAR_RIGHT`, `MEMBER_LIST_ITEM`, `VOICE_USER_CARD`, `USER_SETTINGS`.
- Every viewer needs the native `USE_PLUGINS` permission.

## Build

Requires [Bun](https://bun.sh/) and Git:

```bash
bun run setup
bun run build
```

`bun run setup` pins the Sharkord SDK and `@sharkord/ui` packages to `v0.0.35` and links `@sharkord/plugin-builder`.

The build output is created under `dist/`:

- `dist/christmas-decorations/manifest.json`
- `dist/christmas-decorations/server/index.js`
- `dist/christmas-decorations/client/index.js`
- `dist/christmas-decorations-<version>.tar.gz`
- `dist/<version>.json`

## Install

Copy `dist/christmas-decorations/` to your Sharkord plugins directory (for example, `/home/sharkord/.config/sharkord/plugins/christmas-decorations/`). The folder name must match the manifest `id` (`christmas-decorations`).

Then enable **Christmas Decorations** in **Server Settings → Plugins**.

## Notes

- All overlays use `pointer-events: none`, so decorations never block clicks.
- `prefers-reduced-motion` disables snow and garland animations.
- No analytics, database migrations, or third-party runtime dependencies. The plugin logo is loaded from `raw.githubusercontent.com`.
- To uninstall, disable the plugin in **Server Settings → Plugins** and remove its folder.

## License

[MIT](LICENSE)
