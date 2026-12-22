import { MapPin, Plus, RotateCcw, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ACCENTS,
  defaultSettings,
  linkName,
  MAX_LINKS,
  WALLPAPERS,
  type QuickLink,
  type Settings,
  type Wallpaper,
} from '../lib/preferences'
import { localCity } from '../lib/time'
import { Favicon } from './Favicon'

type Props = {
  open: boolean
  settings: Settings
  onChange: (settings: Settings) => void
  onClose: () => void
}

const FOCUSABLE =
  'button:not([disabled]), a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])'

function parseOffset(value: string): number | null {
  if (value.trim() === '') return null
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return null
  return Math.max(-1000, Math.min(1000, Math.round(parsed)))
}

function wallpaperPreview(wallpaper: Wallpaper): CSSProperties {
  return {
    background: `radial-gradient(90% 80% at 18% 6%, ${wallpaper.a}cc, transparent 62%), radial-gradient(80% 80% at 88% 18%, ${wallpaper.b}cc, transparent 60%), radial-gradient(90% 90% at 50% 110%, ${wallpaper.c}b3, transparent 64%), ${wallpaper.base}`,
  }
}

export function SettingsPanel({ open, settings, onChange, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const [offsetX, setOffsetX] = useState(String(settings.offsetX))
  const [offsetY, setOffsetY] = useState(String(settings.offsetY))

  // Ref agar effect fokus tidak jalan ulang tiap settings berubah.
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (nodes.length === 0) return

      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    const frame = window.requestAnimationFrame(() => {
      ;(closeRef.current ?? panelRef.current)?.focus({ preventScroll: true })
    })

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.cancelAnimationFrame(frame)
      // Kembalikan fokus ke kolom pencarian, bukan tombol pengaturan.
      document
        .querySelector<HTMLInputElement>('.search-input')
        ?.focus({ preventScroll: true })
    }
  }, [open])

  if (!open) return null

  const update = (patch: Partial<Settings>) => onChange({ ...settings, ...patch })

  const updateLink = (id: string, patch: Partial<QuickLink>) => {
    update({
      links: settings.links.map((link) =>
        link.id === id ? { ...link, ...patch } : link,
      ),
    })
  }

  const removeLink = (id: string) => {
    update({ links: settings.links.filter((link) => link.id !== id) })
  }

  const addLink = () => {
    if (settings.links.length >= MAX_LINKS) return
    update({
      links: [
        ...settings.links,
        { id: crypto.randomUUID(), label: '', url: '' },
      ],
    })
  }

  return (
    <div
      className="settings-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className="settings-panel glass-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        tabIndex={-1}
      >
        <header className="settings-header">
          <div>
            <h2 id="settings-title" className="settings-title">
              Pengaturan
            </h2>
            <p className="settings-subtitle">Tersimpan otomatis di perangkat ini</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-button glass-lite"
            onClick={onClose}
            aria-label="Tutup pengaturan"
          >
            <X size={17} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </header>

        <div className="settings-body">
          <section className="settings-section" aria-labelledby="setting-wallpaper">
            <h3 id="setting-wallpaper" className="settings-label">
              Wallpaper
            </h3>
            <div className="wallpaper-grid">
              {WALLPAPERS.map((wallpaper) => (
                <button
                  key={wallpaper.id}
                  type="button"
                  className="wallpaper-swatch"
                  data-active={settings.wallpaper === wallpaper.id}
                  aria-pressed={settings.wallpaper === wallpaper.id}
                  onClick={() => update({ wallpaper: wallpaper.id })}
                >
                  <span className="swatch-preview" style={wallpaperPreview(wallpaper)} />
                  <span className="swatch-name">{wallpaper.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="settings-section" aria-labelledby="setting-accent">
            <h3 id="setting-accent" className="settings-label">
              Warna aksen
            </h3>
            <div className="accent-row">
              {ACCENTS.map((accent) => (
                <button
                  key={accent.value}
                  type="button"
                  className="accent-dot"
                  style={{ background: accent.value }}
                  data-active={settings.accent === accent.value}
                  aria-label={`Aksen ${accent.name}`}
                  aria-pressed={settings.accent === accent.value}
                  title={accent.name}
                  onClick={() => update({ accent: accent.value })}
                />
              ))}
            </div>
          </section>

          <section className="settings-section" aria-labelledby="setting-clock">
            <h3 id="setting-clock" className="settings-label">
              Jam
            </h3>
            <div className="toggle-row">
              <span>Tampilkan detik</span>
              <button
                type="button"
                role="switch"
                className="switch"
                aria-checked={settings.showSeconds}
                aria-label="Tampilkan detik"
                data-on={settings.showSeconds}
                onClick={() => update({ showSeconds: !settings.showSeconds })}
              >
                <span />
              </button>
            </div>
          </section>

          <section className="settings-section" aria-labelledby="setting-position">
            <h3 id="setting-position" className="settings-label">
              Posisi jam &amp; quick links
            </h3>
            <div className="offset-grid">
              <label className="offset-field">
                <span>Geser X</span>
                <span className="offset-input-wrap">
                  <input
                    type="number"
                    className="settings-input"
                    value={offsetX}
                    min={-1000}
                    max={1000}
                    step={10}
                    inputMode="numeric"
                    aria-label="Geser horizontal dalam piksel"
                    onChange={(event) => {
                      const value = event.target.value
                      setOffsetX(value)
                      const parsed = parseOffset(value)
                      if (parsed !== null) update({ offsetX: parsed })
                    }}
                  />
                  <span className="offset-unit">px</span>
                </span>
              </label>
              <label className="offset-field">
                <span>Geser Y</span>
                <span className="offset-input-wrap">
                  <input
                    type="number"
                    className="settings-input"
                    value={offsetY}
                    min={-1000}
                    max={1000}
                    step={10}
                    inputMode="numeric"
                    aria-label="Geser vertikal dalam piksel"
                    onChange={(event) => {
                      const value = event.target.value
                      setOffsetY(value)
                      const parsed = parseOffset(value)
                      if (parsed !== null) update({ offsetY: parsed })
                    }}
                  />
                  <span className="offset-unit">px</span>
                </span>
              </label>
            </div>
            <p className="settings-note">
              Positif = kanan/bawah, negatif = kiri/atas. Isi 0 untuk posisi tengah.
            </p>
          </section>

          <section className="settings-section" aria-labelledby="setting-location">
            <h3 id="setting-location" className="settings-label">
              Lokasi di top bar
            </h3>
            <div className="location-editor">
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              <input
                className="settings-input"
                value={settings.location}
                maxLength={32}
                placeholder={localCity()}
                aria-label="Teks lokasi"
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => update({ location: event.target.value })}
              />
            </div>
            <p className="settings-note">
              Kosongkan untuk memakai nama kota otomatis dari zona waktu.
            </p>
          </section>

          <section className="settings-section" aria-labelledby="setting-links">
            <div className="settings-label-row">
              <h3 id="setting-links" className="settings-label">
                Quick links
              </h3>
              <span className="settings-count">
                {settings.links.length}/{MAX_LINKS}
              </span>
            </div>

            <div className="link-editor">
              {settings.links.map((link, index) => (
                <div className="link-row" key={link.id}>
                  <span className="link-preview" aria-hidden="true">
                    <Favicon
                      key={`${link.id}-${link.url}`}
                      url={link.url}
                      label={link.label}
                      className="link-preview-favicon"
                    />
                  </span>
                  <input
                    className="settings-input link-name-input"
                    value={link.label}
                    maxLength={40}
                    placeholder={link.url ? linkName('', link.url) : 'Nama (otomatis)'}
                    aria-label={`Nama tautan ${index + 1}`}
                    onChange={(event) => updateLink(link.id, { label: event.target.value })}
                  />
                  <input
                    className="settings-input link-url-input"
                    value={link.url}
                    placeholder="https://contoh.com"
                    inputMode="url"
                    spellCheck={false}
                    aria-label={`URL tautan ${index + 1}`}
                    onChange={(event) => updateLink(link.id, { url: event.target.value })}
                  />
                  <button
                    type="button"
                    className="row-remove"
                    onClick={() => removeLink(link.id)}
                    aria-label={`Hapus ${linkName(link.label, link.url)}`}
                    title="Hapus tautan"
                  >
                    <Trash2 size={15} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              ))}

              {settings.links.length === 0 && (
                <p className="settings-note">Belum ada tautan. Tambahkan di bawah.</p>
              )}
            </div>

            <button
              type="button"
              className="add-link"
              onClick={addLink}
              disabled={settings.links.length >= MAX_LINKS}
            >
              <Plus size={15} strokeWidth={2} aria-hidden="true" />
              Tambah tautan
            </button>
            <p className="settings-note">
              Ikon diambil otomatis dari favicon situs. Nama kosong otomatis pakai domain.
            </p>
          </section>
        </div>

        <footer className="settings-footer">
          <p className="settings-footnote">
            Data tersimpan lokal di browser. Tidak ada server, tidak ada akun.
          </p>
          <button
            type="button"
            className="reset-button"
            onClick={() => {
              setOffsetX('0')
              setOffsetY('0')
              onChange(defaultSettings())
            }}
          >
            <RotateCcw size={14} strokeWidth={1.9} aria-hidden="true" />
            Pulihkan default
          </button>
        </footer>
      </div>
    </div>
  )
}
