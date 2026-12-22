import { ArrowUpRight, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { buildSearchUrl, parseQuery, SEARCH_SERVICES } from '../lib/search'

const PREFIX_SERVICES = SEARCH_SERVICES.filter((service) => service.prefix)

export function SearchField() {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const parsed = parseQuery(value)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true })
    }, 140)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.defaultPrevented) return
      const active = document.activeElement
      if (
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement
      ) {
        return
      }
      event.preventDefault()
      inputRef.current?.focus({ preventScroll: true })
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const applyPrefix = (prefix: string) => {
    setValue(`${prefix}: `)
    window.requestAnimationFrame(() => {
      const input = inputRef.current
      if (!input) return
      input.focus({ preventScroll: true })
      const end = input.value.length
      input.setSelectionRange(end, end)
    })
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const url = buildSearchUrl(value)
    if (url) window.location.assign(url)
  }

  const placeholder = parsed.explicit
    ? parsed.service.placeholder
    : SEARCH_SERVICES[0].placeholder

  return (
    <div className="search-wrap">
      <form className="search-field" role="search" onSubmit={submit}>
        <Search className="search-icon" size={18} strokeWidth={1.8} aria-hidden="true" />
        <input
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          aria-label="Pencarian"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="search-input"
        />

        {parsed.explicit ? (
          <span className="service-pill">{parsed.service.label}</span>
        ) : (
          <kbd className="enter-key" aria-hidden="true">
            ↵
          </kbd>
        )}

        <button
          type="submit"
          className="search-submit"
          aria-label={parsed.explicit ? `Cari di ${parsed.service.label}` : 'Cari di Google'}
        >
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </form>

      <div className="search-hints">
        <span className="hints-label">Cari di</span>
        {PREFIX_SERVICES.map((service) => (
          <button
            key={service.id}
            type="button"
            className="prefix-chip"
            data-active={parsed.explicit && parsed.service.id === service.id}
            onClick={() => applyPrefix(service.prefix ?? '')}
          >
            <code>{service.prefix}:</code>
            <span>{service.label}</span>
          </button>
        ))}
        <span className="shortcut-hint" aria-hidden="true">
          <kbd>/</kbd> fokus
        </span>
      </div>
    </div>
  )
}
