import type { Language } from './i18n'

export type SearchServiceId = 'google' | 'github' | 'youtube' | 'reddit'

type SearchService = {
  id: SearchServiceId
  label: string
  prefix?: string
  placeholder: Record<Language, string>
}

export const SEARCH_SERVICES: SearchService[] = [
  {
    id: 'google',
    label: 'Google',
    placeholder: {
      en: 'Search Google, or type gh: · yt: · r:',
      id: 'Cari di Google, atau ketik gh: · yt: · r:',
    },
  },
  {
    id: 'github',
    label: 'GitHub',
    prefix: 'gh',
    placeholder: {
      en: 'Search repositories on GitHub…',
      id: 'Cari repositori di GitHub…',
    },
  },
  {
    id: 'youtube',
    label: 'YouTube',
    prefix: 'yt',
    placeholder: {
      en: 'Search videos on YouTube…',
      id: 'Cari video di YouTube…',
    },
  },
  {
    id: 'reddit',
    label: 'Reddit',
    prefix: 'r',
    placeholder: {
      en: 'Search discussions on Reddit…',
      id: 'Cari diskusi di Reddit…',
    },
  },
]

const PREFIX_RE = /^(gh|yt|r):\s*(.*)$/i

type ParsedQuery = {
  explicit: boolean
  service: SearchService
  query: string
}

function serviceById(id: SearchServiceId): SearchService {
  return SEARCH_SERVICES.find((service) => service.id === id) ?? SEARCH_SERVICES[0]
}

export function parseQuery(raw: string): ParsedQuery {
  const match = raw.match(PREFIX_RE)
  if (!match) {
    return { explicit: false, service: SEARCH_SERVICES[0], query: raw.trim() }
  }

  const prefix = match[1].toLowerCase()
  const id: SearchServiceId =
    prefix === 'gh' ? 'github' : prefix === 'yt' ? 'youtube' : 'reddit'

  return { explicit: true, service: serviceById(id), query: match[2].trim() }
}

export function buildSearchUrl(raw: string): string | null {
  const { service, query } = parseQuery(raw)
  if (!query) return null

  const encoded = encodeURIComponent(query)

  switch (service.id) {
    case 'github':
      return `https://github.com/search?type=repositories&q=${encoded}`
    case 'youtube':
      return `https://www.youtube.com/results?search_query=${encoded}`
    case 'reddit':
      return `https://www.reddit.com/search/?q=${encoded}`
    default:
      return `https://www.google.com/search?q=${encoded}`
  }
}
