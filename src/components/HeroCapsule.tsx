import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'
import { formatFullDate, timeParts } from '../lib/time'
import { SearchField } from './SearchField'

type Props = {
  now: Date
  showSeconds: boolean
  language: Language
}

export function HeroCapsule({ now, showSeconds, language }: Props) {
  const { hours, minutes, seconds } = timeParts(now)
  const t = strings(language)

  return (
    <section className="hero-capsule glass-panel" aria-label={t.heroAria}>
      <div className="hero-inner">
        <div className="clock-block">
          <time className="clock" dateTime={now.toISOString()}>
            {hours}:{minutes}
            {showSeconds && <span className="clock-seconds">:{seconds}</span>}
          </time>
          <p className="date-line">{formatFullDate(now, language)}</p>
        </div>

        <SearchField language={language} />
      </div>
    </section>
  )
}
