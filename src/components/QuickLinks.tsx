import { linkName, toHref, type QuickLink } from '../lib/preferences'
import { Favicon } from './Favicon'

type Props = {
  links: QuickLink[]
}

export function QuickLinks({ links }: Props) {
  if (links.length === 0) return null

  return (
    <nav className="quicklinks" aria-label="Tautan cepat">
      {links.map((link) => {
        const name = linkName(link.label, link.url)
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
