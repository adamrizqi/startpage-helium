import type { Language } from './i18n'

const LOCALES: Record<Language, string> = {
  en: 'en-US',
  id: 'id-ID',
}

const fullDates: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(LOCALES.en, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  id: new Intl.DateTimeFormat(LOCALES.id, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
}

const shortDates: Record<Language, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat(LOCALES.en, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }),
  id: new Intl.DateTimeFormat(LOCALES.id, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }),
}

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

export function formatFullDate(date: Date, language: Language): string {
  return fullDates[language].format(date).replace(/,/g, '')
}

export function formatShortDate(date: Date, language: Language): string {
  return shortDates[language].format(date).replace(/,/g, '')
}

export function localCity(language: Language): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const city = zone.split('/').pop() ?? zone
    return city.replace(/_/g, ' ')
  } catch {
    return language === 'id' ? 'Lokal' : 'Local'
  }
}
