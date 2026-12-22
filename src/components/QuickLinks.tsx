import type { QuickLink } from '../lib/preferences'
import { toHref } from '../lib/preferences'
import { Favicon } from './Favicon'

type Props = {
  links: QuickLink[]
}

export function QuickLinks({ links }: Props) {
  if (links.length === 0) return null

  return (
    <nav className="quicklinks" aria-label="Tautan cepat">
      {links.map((link) => (
        <a
          key={link.id}
          className="quicklink glass-lite"
          href={toHref(link.url)}
          title={link.label}
        >
          <span className="quicklink-icon">
            <Favicon
              key={`${link.id}-${link.url}`}
              url={link.url}
              label={link.label}
              className="quicklink-favicon"
            />
          </span>
          <span className="quicklink-label">{link.label}</span>
        </a>
      ))}
    </nav>
  )
}
