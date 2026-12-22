import { toHref } from './preferences'

// Urutan fallback: favicon situs, Google s2, DuckDuckGo.
export function faviconSources(url: string): string[] {
  const href = toHref(url)
  if (href === '#') return []

  try {
    const parsed = new URL(href)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return []
    if (!parsed.hostname) return []

    const host = parsed.hostname
    return [
      `${parsed.origin}/favicon.ico`,
      `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`,
      `https://icons.duckduckgo.com/ip3/${host}.ico`,
    ]
  } catch {
    return []
  }
}
