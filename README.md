# Startpage Helium

Startpage / new tab ringan untuk Helium Browser. Jam besar, pencarian cepat, quick links, dan catatan fokus dalam satu layar, dengan efek kaca CSS.

![Preview](docs/preview.png)

## Fitur

- Jam dan tanggal mengikuti bahasa & zona waktu perangkat. Detik tampil di kanan dan bisa disembunyikan dari Pengaturan.
- Pencarian Google dengan prefix `gh:` (GitHub), `yt:` (YouTube), dan `r:` (Reddit).
- Quick links kosong secara default; tambah/edit dari Pengaturan (maks. 8), ikon otomatis dari favicon situs, nama otomatis pakai domain kalau dikosongkan.
- Scratchpad "Fokus hari ini" yang tersimpan otomatis.
- Lokasi di top bar bisa diganti; kosongkan untuk memakai nama kota dari zona waktu.
- 4 wallpaper, 6 warna aksen, posisi jam & quick links bisa diatur lewat offset X/Y dalam px (0 = tengah, positif = kanan/bawah).
- Kaca CSS ringan (`backdrop-filter`), tanpa WebGL dan tanpa aset eksternal.
- Semua pengaturan tersimpan di `localStorage` (`startpage.preferences.v1`).

## Pengaturan

Klik ikon pengaturan di kanan atas:

- **Wallpaper**: Midnight, Ocean, Dusk, Graphite.
- **Warna aksen**: 6 pilihan.
- **Jam**: tampilkan/sembunyikan detik.
- **Posisi jam & quick links**: input manual Geser X dan Geser Y (px).
- **Lokasi di top bar**: teks bebas.
- **Quick links**: tambah, edit nama/URL, hapus.
- **Pulihkan default**: reset semua ke bawaan.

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
  icon.png          # ikon ekstensi putih (logo Helium)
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
