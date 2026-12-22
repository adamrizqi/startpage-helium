// Script eksternal agar lolos CSP MV3; set warna latar sebelum paint.
;(function () {
  try {
    var raw = localStorage.getItem('startpage.preferences.v1')
    if (!raw) return

    var data = JSON.parse(raw)
    var palettes = {
      midnight: '#05060b',
      ocean: '#03100f',
      dusk: '#0b0509',
      graphite: '#07080a',
    }
    var base = data && palettes[data.wallpaper]
    if (!base) return

    document.documentElement.style.backgroundColor = base
    var meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', base)
  } catch {}
})()
