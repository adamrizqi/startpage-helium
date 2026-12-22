import { MapPin, Settings2 } from 'lucide-react'
import { formatShortDate, localCity } from '../lib/time'

type Props = {
  now: Date
  location: string
  onOpenSettings: () => void
}

export function TopBar({ now, location, onOpenSettings }: Props) {
  const city = location.trim() || localCity()
  const date = formatShortDate(now)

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
          aria-label="Buka pengaturan"
          title="Pengaturan"
        >
          <Settings2 size={17} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
