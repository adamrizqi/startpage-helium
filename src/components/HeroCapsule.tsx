import { formatFullDate, timeParts } from '../lib/time'
import { SearchField } from './SearchField'

type Props = {
  now: Date
  showSeconds: boolean
}

export function HeroCapsule({ now, showSeconds }: Props) {
  const { hours, minutes, seconds } = timeParts(now)

  return (
    <section className="hero-capsule glass-panel" aria-label="Jam dan pencarian cepat">
      <div className="hero-inner">
        <div className="clock-block">
          <time className="clock" dateTime={now.toISOString()}>
            {hours}:{minutes}
            {showSeconds && <span className="clock-seconds">:{seconds}</span>}
          </time>
          <p className="date-line">{formatFullDate(now)}</p>
        </div>

        <SearchField />
      </div>
    </section>
  )
}
