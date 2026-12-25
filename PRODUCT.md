# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who wants a calm new-tab startpage, including Helium Browser and other Chromium users. They open it many times a day to glance at the time and date, start a search, reach a few quick links, and jot down a short focus for the day on one screen.

## Product Purpose

A lightweight startpage / new-tab replacement delivered as a browser extension. It puts a large clock, quick search, up to 8 quick links, and an auto-saving "Today's focus" scratchpad on a single screen with a CSS glass look. Success measures are not yet defined.

## Positioning

Its signature draw is a polished glass look: CSS glass visuals with selectable wallpapers, accent colors, and an optional custom background, kept on a simple startpage rather than a busy dashboard.

## Operating Context

Opens in place of the browser's new tab. Wallpapers, accent color, language, clock seconds, clock/quick-link offsets, top-bar location, quick links, and the focus note are adjusted in the in-page settings panel. Settings persist in browser `localStorage`. The interface is available in English and Indonesian, and dates follow the chosen language. Work runs offline from bundled extension assets.

## Capabilities and Constraints

- Clock and date follow the selected language and device time zone; the date omits the year, and seconds can be hidden.
- Google search understands `gh:` (GitHub), `yt:` (YouTube), and `r:` (Reddit) prefixes; search can also fall back to a URL.
- Quick links: up to 8, empty by default, editable in Settings; icons are fetched from each site's favicon with Google/DuckDuckGo fallbacks and a first-letter monogram as the last resort; an empty name falls back to the domain.
- Focus note auto-saves as "Today's focus".
- Top bar location can be overridden; empty falls back to the city from the time zone.
- 4 wallpapers (Midnight, Ocean, Dusk, Graphite), 6 accent colors, and manual X/Y pixel offsets for the clock and quick links.
- Custom background upload (JPG, PNG, WebP, GIF, AVIF), resized to max 1920 px, compressed, and stored locally.
- Current stack: React 19, TypeScript, Vite, Tailwind CSS v4, lucide-react, packaged as a Manifest V3 extension with no inline scripts so it satisfies `script-src 'self'`.
- Preferences live in `localStorage` under `startpage.preferences.v1`; a custom background uses `startpage.background.v1`.
- Current implementation uses no WebGL and bundles no external assets; the only outbound requests are quick-link favicons and user-submitted searches.
- Open decision: which non-functional constraints (local-only privacy, small dependency footprint, CSP-safe extension packaging, bilingual support) must be preserved long term. The user did not choose among them.

## Brand Commitments

- Name: Startpage Helium.
- Existing assets: white Helium extension icon in `public/icon.png`; preview image in `docs/preview.png`.
- Bilingual interface: English (default) and Indonesian.
- Chosen personality focus: a polished glass look on a calm startpage.
- License: MIT, © 2026 Adam Rizqi.

## Evidence on Hand

- `README.md` documents features, download/build steps, settings, and project structure.
- `docs/preview.png` shows the current visual result.
- Working implementation in `src/`, built output in `dist/`, and release archive in `release/`.
- No real user testimonials, case studies, press mentions, or usage metrics are on hand. Do not fabricate them.

## Product Principles

- Keep the new tab calm and uncluttered: one clear screen for time, search, links, and focus.
- Treat the glass look as the signature strength, not as a side detail.
- Make it immediately useful to any Chromium user who wants a calm startpage.

## Accessibility & Inclusion

No accessibility standard or specific user needs have been established yet. The existing interface supports English and Indonesian.
