import { ImagePlus, MapPin, Plus, RotateCcw, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  BackgroundError,
  fileToBackground,
} from '../lib/background'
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
import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'
import { localCity } from '../lib/time'
import { Favicon } from './Favicon'

type Props = {
  open: boolean
  settings: Settings
  background: string | null
  onChange: (settings: Settings) => void
  onBackgroundChange: (next: string | null) => boolean
  onClose: () => void
}

const FOCUSABLE =
  'button:not([disabled]), a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])'

const LANGUAGES: { value: Language; label: 'languageEnglish' | 'languageIndonesian' }[] = [
  { value: 'en', label: 'languageEnglish' },
  { value: 'id', label: 'languageIndonesian' },
]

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

export function SettingsPanel({
  open,
  settings,
  background,
  onChange,
  onBackgroundChange,
  onClose,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const onCloseRef = useRef(onClose)
  const [offsetX, setOffsetX] = useState(String(settings.offsetX))
  const [offsetY, setOffsetY] = useState(String(settings.offsetY))
  const [backgroundBusy, setBackgroundBusy] = useState(false)
  const [backgroundError, setBackgroundError] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  // Ref agar effect fokus tidak jalan ulang tiap settings berubah.
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    setConfirmReset(false)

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

  const t = strings(settings.language)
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

  const pickBackground = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setBackgroundError(null)
    setBackgroundBusy(true)
    try {
      const dataUrl = await fileToBackground(file)
      if (!onBackgroundChange(dataUrl)) setBackgroundError(t.backgroundErrorSave)
    } catch (error) {
      const code = error instanceof BackgroundError ? error.code : 'unsupported'
      setBackgroundError(
        code === 'too-large'
          ? t.backgroundErrorTooLarge
          : t.backgroundErrorUnsupported,
      )
    } finally {
      setBackgroundBusy(false)
    }
  }

  const removeBackground = () => {
    setBackgroundError(null)
    onBackgroundChange(null)
  }

  const restoreDefaults = () => {
    setOffsetX('0')
    setOffsetY('0')
    setBackgroundError(null)
    setConfirmReset(false)
    onChange(defaultSettings())
    onBackgroundChange(null)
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
              {t.settingsTitle}
            </h2>
            <p className="settings-subtitle">{t.settingsSubtitle}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-button glass-lite"
            onClick={onClose}
            aria-label={t.closeSettings}
          >
            <X size={17} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </header>

        <div className="settings-body">
          <section className="settings-section" aria-labelledby="setting-language">
            <h3 id="setting-language" className="settings-label">
              {t.languageLabel}
            </h3>
            <div className="language-row" role="group" aria-label={t.languageLabel}>
              {LANGUAGES.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="language-option"
                  data-active={settings.language === option.value}
                  aria-pressed={settings.language === option.value}
                  onClick={() => update({ language: option.value })}
                >
                  {t[option.label]}
                </button>
              ))}
            </div>
            <p className="settings-note">{t.languageNote}</p>
          </section>

          <section className="settings-section" aria-labelledby="setting-wallpaper">
            <h3 id="setting-wallpaper" className="settings-label">
              {t.wallpaper}
            </h3>
            <div className="wallpaper-grid">
              {WALLPAPERS.map((wallpaper) => (
                <button
                  key={wallpaper.id}
                  type="button"
                  className="wallpaper-swatch"
                  data-active={!background && settings.wallpaper === wallpaper.id}
                  aria-pressed={!background && settings.wallpaper === wallpaper.id}
                  onClick={() => {
                    setBackgroundError(null)
                    update({ wallpaper: wallpaper.id })
                    if (background) onBackgroundChange(null)
                  }}
                >
                  <span className="swatch-preview" style={wallpaperPreview(wallpaper)} />
                  <span className="swatch-name">{wallpaper.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="settings-section" aria-labelledby="setting-background">
            <h3 id="setting-background" className="settings-label">
              {t.background}
            </h3>
            {background && (
              <div className="background-preview">
                <img src={background} alt={t.backgroundPreviewAlt} />
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              className="background-file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              onChange={pickBackground}
            />
            <div className="background-actions">
              <button
                type="button"
                className="add-link"
                disabled={backgroundBusy}
                onClick={() => fileInputRef.current?.click()}
              >
                <ImagePlus size={15} strokeWidth={2} aria-hidden="true" />
                {backgroundBusy
                  ? t.backgroundProcessing
                  : background
                    ? t.backgroundReplace
                    : t.backgroundUpload}
              </button>
              {background && (
                <button
                  type="button"
                  className="reset-button"
                  onClick={removeBackground}
                >
                  <Trash2 size={14} strokeWidth={1.9} aria-hidden="true" />
                  {t.backgroundRemove}
                </button>
              )}
            </div>
            {backgroundError && (
              <p className="settings-note settings-error" role="alert">
                {backgroundError}
              </p>
            )}
            <p className="settings-note">{t.backgroundNote}</p>
          </section>

          <section className="settings-section" aria-labelledby="setting-accent">
            <h3 id="setting-accent" className="settings-label">
              {t.accent}
            </h3>
            <div className="accent-row">
              {ACCENTS.map((accent) => (
                <button
                  key={accent.value}
                  type="button"
                  className="accent-dot"
                  style={{ background: accent.value }}
                  data-active={settings.accent === accent.value}
                  aria-label={t.accentAria(accent.name)}
                  aria-pressed={settings.accent === accent.value}
                  title={accent.name}
                  onClick={() => update({ accent: accent.value })}
                />
              ))}
            </div>
          </section>

          <section className="settings-section" aria-labelledby="setting-clock">
            <h3 id="setting-clock" className="settings-label">
              {t.clock}
            </h3>
            <div className="toggle-row">
              <span>{t.showSeconds}</span>
              <button
                type="button"
                role="switch"
                className="switch"
                aria-checked={settings.showSeconds}
                aria-label={t.showSeconds}
                data-on={settings.showSeconds}
                onClick={() => update({ showSeconds: !settings.showSeconds })}
              >
                <span />
              </button>
            </div>
          </section>

          <section className="settings-section" aria-labelledby="setting-position">
            <h3 id="setting-position" className="settings-label">
              {t.position}
            </h3>
            <div className="offset-grid">
              <label className="offset-field">
                <span>{t.offsetX}</span>
                <span className="offset-input-wrap">
                  <input
                    type="number"
                    className="settings-input"
                    value={offsetX}
                    min={-1000}
                    max={1000}
                    step={10}
                    inputMode="numeric"
                    aria-label={t.offsetXAria}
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
                <span>{t.offsetY}</span>
                <span className="offset-input-wrap">
                  <input
                    type="number"
                    className="settings-input"
                    value={offsetY}
                    min={-1000}
                    max={1000}
                    step={10}
                    inputMode="numeric"
                    aria-label={t.offsetYAria}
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
            <p className="settings-note">{t.positionNote}</p>
          </section>

          <section className="settings-section" aria-labelledby="setting-location">
            <h3 id="setting-location" className="settings-label">
              {t.location}
            </h3>
            <div className="location-editor">
              <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
              <input
                className="settings-input"
                value={settings.location}
                maxLength={32}
                placeholder={localCity(settings.language)}
                aria-label={t.locationAria}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => update({ location: event.target.value })}
              />
            </div>
            <p className="settings-note">{t.locationNote}</p>
          </section>

          <section className="settings-section" aria-labelledby="setting-links">
            <div className="settings-label-row">
              <h3 id="setting-links" className="settings-label">
                {t.quickLinks}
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
                    placeholder={
                      link.url
                        ? linkName('', link.url, t.linkFallback)
                        : t.linkNamePlaceholder
                    }
                    aria-label={t.linkNameAria(index + 1)}
                    onChange={(event) => updateLink(link.id, { label: event.target.value })}
                  />
                  <input
                    className="settings-input link-url-input"
                    value={link.url}
                    placeholder={t.linkUrlPlaceholder}
                    inputMode="url"
                    spellCheck={false}
                    aria-label={t.linkUrlAria(index + 1)}
                    onChange={(event) => updateLink(link.id, { url: event.target.value })}
                  />
                  <button
                    type="button"
                    className="row-remove"
                    onClick={() => removeLink(link.id)}
                    aria-label={t.removeLinkAria(linkName(link.label, link.url, t.linkFallback))}
                    title={t.removeLinkTitle}
                  >
                    <Trash2 size={15} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              ))}

              {settings.links.length === 0 && (
                <p className="settings-note">{t.noLinks}</p>
              )}
            </div>

            <button
              type="button"
              className="add-link"
              onClick={addLink}
              disabled={settings.links.length >= MAX_LINKS}
            >
              <Plus size={15} strokeWidth={2} aria-hidden="true" />
              {t.addLink}
            </button>
            <p className="settings-note">{t.linksNote}</p>
          </section>
        </div>

        <footer className="settings-footer">
          <p className="settings-footnote">{t.footnote}</p>
          {confirmReset ? (
            <div
              className="reset-confirm"
              role="group"
              aria-label={t.resetConfirm}
            >
              <span className="reset-confirm-text">{t.resetConfirm}</span>
              <button
                type="button"
                className="reset-button reset-button--danger"
                onClick={restoreDefaults}
              >
                <RotateCcw size={14} strokeWidth={1.9} aria-hidden="true" />
                {t.resetConfirmAction}
              </button>
              <button
                type="button"
                className="reset-button"
                onClick={() => setConfirmReset(false)}
                autoFocus
              >
                {t.resetCancel}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="reset-button"
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} strokeWidth={1.9} aria-hidden="true" />
              {t.reset}
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}
