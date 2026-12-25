# Startpage Helium

[![Release](https://img.shields.io/github/v/release/adamrizqi/startpage-helium?label=release)](https://github.com/adamrizqi/startpage-helium/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A lightweight startpage / new tab for Helium Browser. A large clock, quick search, quick links, and a focus scratchpad on one screen, with a CSS glass effect.

![Preview](docs/preview.png)

## Features

- Clock and date follow the selected language and your device time zone. The date omits the year, and seconds sit to the right of the clock and can be hidden in Settings.
- Google search with `gh:` (GitHub), `yt:` (YouTube), and `r:` (Reddit) prefixes. Typing a URL opens it directly.
- Quick links are empty by default; add or edit up to 8 from Settings. Icons come from each site's favicon (trying the site's `/favicon.ico`, then Google and DuckDuckGo icon services), falling back to the first letter if none loads; an empty name falls back to the domain.
- Auto-saving "Today's focus" scratchpad.
- Top bar location can be overridden; leave it empty to use the city name from your time zone.
- 4 wallpapers, 6 accent colors, and manual X/Y pixel offsets for the clock and quick links (0 = center, positive = right/down).
- Custom background image upload (JPG, PNG, WebP, GIF, or AVIF). Images are resized to max 1920 px, compressed, and stored locally in `localStorage`.
- English and Indonesian interface; English is the default. Dates follow the same language.
- Lightweight CSS glass (`backdrop-filter`), no WebGL, and no bundled external assets. The only network requests are quick-link favicons (and the Google search you submit).
- All settings are stored in `localStorage` (`startpage.preferences.v1`); a custom background uses its own key (`startpage.background.v1`).

## Download (no Node.js)

1. Download `startpage-helium-v1.0.0.zip` from [Releases](https://github.com/adamrizqi/startpage-helium/releases/latest).
2. Extract the ZIP to a folder you want to keep.
3. Open `helium://extensions` (or `chrome://extensions`), enable **Developer mode**, click **Load unpacked**, and select the extracted folder (the one containing `manifest.json`).
4. Open a new tab. The startpage is now active.

The ZIP is the production build of `dist/`, so no build tools are needed.

## Build from source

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

## Settings

Click the settings icon in the top right, or press `,` (or `Ctrl+,`) when not typing:

- **Language**: English or Indonesian.
- **Wallpaper**: Midnight, Ocean, Dusk, Graphite.
- **Custom background**: upload or replace an image, or remove it to return to the wallpaper preset.
- **Accent color**: 6 choices.
- **Clock**: show or hide seconds.
- **Clock & quick links position**: manual X and Y offset inputs in px.
- **Top bar location**: free text.
- **Quick links**: add, edit name/URL, remove.
- **Restore defaults**: reset everything to the defaults (asks for confirmation).

## Project structure

```text
public/
  manifest.json     # Manifest V3, overrides newtab to index.html
  theme-init.js     # sets the background color before paint (external script, MV3 CSP safe)
  icon.png          # white extension icon (Helium logo)
src/
  components/       # TopBar, HeroCapsule, SearchField, QuickLinks, Scratchpad, SettingsPanel
  lib/              # preferences, i18n, background, search, time formatting
  index.css
docs/preview.png
LICENSE
```

`vite.config.ts` uses `base: './'` so assets load with relative paths under `chrome-extension://`. There are no inline scripts in `index.html`, so it passes the `script-src 'self'` CSP.

## Credits

- [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) — liquid glass effect reference.
- [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) — Apple HIG visual direction reference.

## License

[MIT](LICENSE) © 2026 Adam Rizqi
