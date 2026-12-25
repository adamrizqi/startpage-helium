import { Plus } from 'lucide-react'
import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'
import { linkName, toHref, type QuickLink } from '../lib/preferences'
import { Favicon } from './Favicon'

type Props = {
  links: QuickLink[]
  language: Language
  onOpenSettings: () => void
}

export function QuickLinks({ links, language, onOpenSettings }: Props) {
  const t = strings(language)
  // Tautan tanpa URL yang bisa dibuka tidak ditampilkan sebagai kotak kosong.
  const visible = links.filter((link) => toHref(link.url) !== '#')

  if (visible.length === 0) {
    return (
      <nav className="quicklinks-wrap" aria-label={t.quickLinks}>
        <div className="quicklinks-empty glass-lite">
          <p className="quicklinks-empty-text">
            <strong>{t.quickLinksEmpty}</strong> {t.quickLinksEmptyHint}
          </p>
          <button
            type="button"
            className="quicklinks-empty-action"
            onClick={onOpenSettings}
          >
            <Plus size={15} strokeWidth={2} aria-hidden="true" />
            {t.quickLinksAdd}
          </button>
        </div>
      </nav>
    )
  }

  return (
    <nav className="quicklinks-wrap" aria-label={t.quickLinks}>
      <div className="quicklinks">
        {visible.map((link) => {
          const name = linkName(link.label, link.url, t.linkFallback)
          return (
            <a
              key={link.id}
              className="quicklink glass-lite"
              href={toHref(link.url)}
              title={name}
            >
              <span className="quicklink-icon">
                <Favicon
                  url={link.url}
                  label={name}
                  className="quicklink-favicon"
                />
              </span>
              <span className="quicklink-label">{name}</span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}
