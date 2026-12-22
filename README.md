# Startpage Helium

A lightweight startpage / new tab for Helium Browser. A large clock, quick search, quick links, and a focus scratchpad on one screen, with a CSS glass effect.

<img width="2880" height="1800" alt="image" src="https://github.com/user-attachments/assets/23eb660d-4c6d-4adb-84e9-31012e076be4" />


## Features

- Clock and date follow the selected language and your device time zone. Seconds sit to the right of the clock and can be hidden in Settings.
- Google search with `gh:` (GitHub), `yt:` (YouTube), and `r:` (Reddit) prefixes.
- Quick links are empty by default; add or edit up to 8 from Settings. Icons are fetched automatically from site favicons, and an empty name falls back to the domain.
- Auto-saving "Today's focus" scratchpad.
- Top bar location can be overridden; leave it empty to use the city name from your time zone.
- 4 wallpapers, 6 accent colors, and manual X/Y pixel offsets for the clock and quick links (0 = center, positive = right/down).
- Custom background image upload (JPG, PNG, WebP, GIF, or AVIF). Images are resized to max 1920 px, compressed, and stored locally in `localStorage`.
- English and Indonesian interface; English is the default. Dates follow the same language.
- Lightweight CSS glass (`backdrop-filter`), no WebGL, no external assets.
- All settings are stored in `localStorage` (`startpage.preferences.v1`); a custom background uses its own key (`startpage.background.v1`).

## Settings

Click the settings icon in the top right:

- **Language**: English or Indonesian.
- **Wallpaper**: Midnight, Ocean, Dusk, Graphite.
- **Custom background**: upload or replace an image, or remove it to return to the wallpaper preset.
- **Accent color**: 6 choices.
- **Clock**: show or hide seconds.
- **Clock & quick links position**: manual X and Y offset inputs in px.
- **Top bar location**: free text.
- **Quick links**: add, edit name/URL, remove.
- **Restore defaults**: reset everything to the defaults.

## Use as a local extension

Requires Node.js 20+.

```bash
npm install
npm run build
```

Then open `helium://extensions` (or `chrome://extensions`), enable **Developer mode**, click **Load unpacked**, and select the `dist/` folder. New tabs will use this startpage automatically.

After changing code, run `npm run build` and click **Reload** on the extension card.

Other commands:

```bash
npm run dev      # dev server at http://localhost:5173
npm run preview  # preview the production build at http://localhost:4173
npm run lint     # oxlint
```

## Project structure

```text
public/
  manifest.json     # Manifest V3, overrides newtab to index.html
  theme-init.js     # sets the background color before paint (external script, MV3 CSP safe)
  icon.png          # white extension icon (Helium logo)
src/
  components/       # TopBar, HeroCapsule, SearchField, QuickLinks, Scratchpad, SettingsPanel
  lib/              # preferences, i18n, search, favicon, time formatting
  index.css
docs/preview.png
```

`vite.config.ts` uses `base: './'` so assets load with relative paths under `chrome-extension://`. There are no inline scripts in `index.html`, so it passes the `script-src 'self'` CSP.

## Credits

- [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) — liquid glass effect reference.
- [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) — Apple HIG visual direction reference.
