const locale =
  typeof navigator !== 'undefined' && navigator.language
    ? navigator.language
    : 'id-ID'

const fullDate = new Intl.DateTimeFormat(locale, {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const shortDate = new Intl.DateTimeFormat(locale, {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

export function timeParts(date: Date): {
  hours: string
  minutes: string
  seconds: string
} {
  return {
    hours: String(date.getHours()).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0'),
    seconds: String(date.getSeconds()).padStart(2, '0'),
  }
}

export function formatFullDate(date: Date): string {
  return fullDate.format(date).replace(/,/g, '')
}

export function formatShortDate(date: Date): string {
  return shortDate.format(date).replace(/,/g, '')
}

export function localCity(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const city = zone.split('/').pop() ?? zone
    return city.replace(/_/g, ' ')
  } catch {
    return 'Lokal'
  }
}
