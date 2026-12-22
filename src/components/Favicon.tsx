import { useState } from 'react'
import { faviconSources } from '../lib/favicon'

type Props = {
  url: string
  label: string
  className?: string
}

function fallbackChar(label: string, url: string): string {
  const source =
    label.trim() || url.replace(/^[a-z]+:\/\//i, '').replace(/^www\./i, '')
  return (source[0] ?? '?').toUpperCase()
}

// key dari parent mereset percobaan saat URL berubah.
export function Favicon({ url, label, className }: Props) {
  const sources = faviconSources(url)
  const [index, setIndex] = useState(0)
  const src = sources[index]

  if (!src) {
    return (
      <span className={`favicon-fallback ${className ?? ''}`} aria-hidden="true">
        {fallbackChar(label, url)}
      </span>
    )
  }

  return (
    <img
      key={src}
      src={src}
      alt=""
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setIndex((current) => current + 1)}
    />
  )
}
