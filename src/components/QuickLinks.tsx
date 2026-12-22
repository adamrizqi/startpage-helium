import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'
import { linkName, toHref, type QuickLink } from '../lib/preferences'
import { Favicon } from './Favicon'

type Props = {
  links: QuickLink[]
  language: Language
}

export function QuickLinks({ links, language }: Props) {
  if (links.length === 0) return null
  const t = strings(language)

  return (
    <nav className="quicklinks" aria-label={t.quickLinks}>
      {links.map((link) => {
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
                key={`${link.id}-${link.url}`}
                url={link.url}
                label={name}
                className="quicklink-favicon"
              />
            </span>
            <span className="quicklink-label">{name}</span>
          </a>
        )
      })}
    </nav>
  )
}
