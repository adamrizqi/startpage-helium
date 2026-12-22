# Startpage Helium

Startpage / new tab ringan untuk Helium Browser. Jam besar, pencarian cepat, quick links, dan catatan fokus dalam satu layar, dengan efek kaca CSS.

![Preview](docs/preview.png)

## Fitur

- Jam dan tanggal Indonesia, tanpa layout shift.
- Pencarian Google dengan prefix `gh:` (GitHub), `yt:` (YouTube), dan `r:` (Reddit).
- Quick links kosong secara default; tambah/edit dari Pengaturan, ikon diambil otomatis dari favicon situs.
- Scratchpad "Fokus hari ini" yang tersimpan otomatis.
- Lokasi di top bar bisa diganti; kosongkan untuk memakai nama kota dari zona waktu.
- 4 wallpaper, 6 warna aksen, posisi horizontal/vertikal jam & quick links, semua data tersimpan di `localStorage`.
- Kaca CSS ringan (`backdrop-filter`), tanpa WebGL dan tanpa aset eksternal.

## Pakai sebagai ekstensi lokal

Butuh Node.js 20+.

```bash
npm install
npm run build
```

Lalu buka `helium://extensions` (atau `chrome://extensions`), aktifkan **Developer mode**, klik **Load unpacked**, dan pilih folder `dist/`. Tab baru otomatis memakai startpage ini.

Setiap habis mengubah kode, jalankan `npm run build` lalu klik **Reload** di kartu ekstensi.

Perintah lain:

```bash
npm run dev      # server pengembangan di http://localhost:5173
npm run preview  # cek hasil build di http://localhost:4173
npm run lint     # oxlint
```

## Struktur singkat

```text
public/
  manifest.json     # Manifest V3, override newtab ke index.html
  theme-init.js     # set warna latar sebelum paint (script eksternal, aman CSP MV3)
  icon.png
src/
  components/       # TopBar, HeroCapsule, SearchField, QuickLinks, Scratchpad, SettingsPanel
  lib/              # preferensi, pencarian, favicon, format waktu
  index.css
docs/preview.png
```

`vite.config.ts` memakai `base: './'` supaya aset relatif dan aman di-load dari `chrome-extension://`. Tidak ada script inline di `index.html`, jadi lolos CSP `script-src 'self'`.

## Kredit

- [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) — referensi efek liquid glass.
- [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) — referensi arah visual ala Apple HIG.
