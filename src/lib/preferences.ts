import type { Language } from './i18n'

type WallpaperId = 'midnight' | 'ocean' | 'dusk' | 'graphite'

export type QuickLink = {
  id: string
  label: string
  url: string
}

export type Settings = {
  wallpaper: WallpaperId
  language: Language
  accent: string
  location: string
  offsetX: number
  offsetY: number
  showSeconds: boolean
  links: QuickLink[]
  goal: string
}

export type Wallpaper = {
  id: WallpaperId
  name: string
  base: string
  a: string
  b: string
  c: string
}

const STORAGE_KEY = 'startpage.preferences.v1'
export const MAX_LINKS = 8

export const WALLPAPERS: Wallpaper[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    base: '#05060b',
    a: '#1d4ed8',
    b: '#6d28d9',
    c: '#0e7490',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    base: '#03100f',
    a: '#0d9488',
    b: '#0369a1',
    c: '#0f766e',
  },
  {
    id: 'dusk',
    name: 'Dusk',
    base: '#0b0509',
    a: '#be123c',
    b: '#6d28d9',
    c: '#9d174d',
  },
  {
    id: 'graphite',
    name: 'Graphite',
    base: '#07080a',
    a: '#334155',
    b: '#1e293b',
    c: '#3f3f46',
  },
]

export const ACCENTS = [
  { name: 'Sky', value: '#8ec5ff' },
  { name: 'Indigo', value: '#a5b4fc' },
  { name: 'Mint', value: '#7ee7c7' },
  { name: 'Rose', value: '#fda4af' },
  { name: 'Amber', value: '#fcd34d' },
  { name: 'Silver', value: '#dbe3ef' },
] as const

export function defaultSettings(): Settings {
  return {
    wallpaper: 'midnight',
    language: 'en',
    accent: ACCENTS[0].value,
    location: '',
    offsetX: 0,
    offsetY: 0,
    showSeconds: true,
    links: [],
    goal: '',
  }
}

// Bersihkan daftar bawaan lama tanpa menghapus tautan yang sudah diedit pengguna.
const LEGACY_DEFAULT_URLS = [
  'https://github.com/adamrizqi',
  'https://sister.unej.ac.id',
  'https://aistudio.google.com',
  'https://vercel.com',
  'https://railway.com',
]

function isLegacyDefaults(links: QuickLink[]): boolean {
  if (links.length !== LEGACY_DEFAULT_URLS.length) return false
  const urls = new Set(links.map((link) => link.url.trim().replace(/\/+$/, '')))
  return LEGACY_DEFAULT_URLS.every((url) => urls.has(url))
}

export function wallpaperById(id: WallpaperId): Wallpaper {
  return WALLPAPERS.find((wallpaper) => wallpaper.id === id) ?? WALLPAPERS[0]
}

export function toHref(url: string): string {
  const value = url.trim()
  if (!value) return '#'
  if (/^(javascript|data|vbscript):/i.test(value)) return '#'
  if (/^[a-z][a-z\d+.-]*:/i.test(value)) return value
  return `https://${value}`
}

export function linkName(label: string, url: string, fallback = 'Link'): string {
  const value = label.trim()
  if (value) return value
  const href = toHref(url)
  if (href === '#') return fallback
  try {
    return new URL(href).hostname.replace(/^www\./i, '') || fallback
  } catch {
    return fallback
  }
}

const MAX_OFFSET = 1000

function readOffset(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0
  return Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, Math.round(value)))
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function readLinks(value: unknown): QuickLink[] | null {
  if (!Array.isArray(value)) return null

  const links: QuickLink[] = []
  for (const item of value) {
    if (!isRecord(item)) continue
    if (typeof item.label !== 'string' || typeof item.url !== 'string') continue
    links.push({
      id: typeof item.id === 'string' && item.id ? item.id : crypto.randomUUID(),
      label: item.label.slice(0, 40),
      url: item.url.slice(0, 500),
    })
    if (links.length >= MAX_LINKS) break
  }
  return links
}

export function loadSettings(): Settings {
  const fallback = defaultSettings()

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback

    const data: unknown = JSON.parse(raw)
    if (!isRecord(data)) return fallback

    const wallpaper = WALLPAPERS.some((item) => item.id === data.wallpaper)
      ? (data.wallpaper as WallpaperId)
      : fallback.wallpaper
    const language: Language = data.language === 'id' ? 'id' : fallback.language

    const accent =
      typeof data.accent === 'string' && /^#[0-9a-f]{6}$/i.test(data.accent)
        ? data.accent
        : fallback.accent

    const storedLinks = readLinks(data.links)
    const links = storedLinks && !isLegacyDefaults(storedLinks) ? storedLinks : []
    const offsetX = readOffset(data.offsetX)
    const offsetY = readOffset(data.offsetY)

    return {
      wallpaper,
      language,
      accent,
      location: typeof data.location === 'string' ? data.location.slice(0, 40) : '',
      offsetX,
      offsetY,
      showSeconds:
        typeof data.showSeconds === 'boolean' ? data.showSeconds : fallback.showSeconds,
      links,
      goal: typeof data.goal === 'string' ? data.goal.slice(0, 4000) : '',
    }
  } catch {
    return fallback
  }
}

export function saveSettings(settings: Settings): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    return true
  } catch {
    // Private mode atau kuota penuh: halaman tetap jalan tanpa persistensi.
    return false
  }
}
