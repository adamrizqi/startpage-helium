import { MapPin, Settings2 } from 'lucide-react'
import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'
import { formatShortDate, localCity } from '../lib/time'

type Props = {
  now: Date
  location: string
  language: Language
  onOpenSettings: () => void
}

export function TopBar({ now, location, language, onOpenSettings }: Props) {
  const t = strings(language)
  const city = location.trim() || localCity(language)
  const date = formatShortDate(now, language)

  return (
    <header className="topbar">
      <div className="location" title={`${city} · ${date}`}>
        <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
        <span className="location-city">{city}</span>
        <span className="location-dot" aria-hidden="true" />
        <span className="location-date">{date}</span>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-button glass-lite"
          onClick={onOpenSettings}
          aria-label={t.openSettings}
          title={`${t.settings} (Ctrl+,)`}
        >
          <Settings2 size={17} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
