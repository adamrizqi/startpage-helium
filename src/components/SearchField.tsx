import { ArrowUpRight, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'
import { buildSearchUrl, parseQuery, SEARCH_SERVICES } from '../lib/search'

const PREFIX_SERVICES = SEARCH_SERVICES.filter((service) => service.prefix)

type Props = {
  language: Language
}

export function SearchField({ language }: Props) {
  const t = strings(language)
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
        active instanceof HTMLTextAreaElement ||
        (active instanceof HTMLElement && active.isContentEditable)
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
    if (!url) {
      inputRef.current?.focus({ preventScroll: true })
      return
    }
    window.location.assign(url)
  }

  const placeholder = parsed.explicit
    ? parsed.service.placeholder[language]
    : SEARCH_SERVICES[0].placeholder[language]

  return (
    <div className="search-wrap">
      <form className="search-field" role="search" onSubmit={submit}>
        <Search className="search-icon" size={18} strokeWidth={1.8} aria-hidden="true" />
        <input
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          aria-label={t.searchAria}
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
          aria-label={t.searchOn(parsed.service.label)}
          disabled={parsed.query.length === 0}
        >
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </form>

      <div className="search-hints">
        <span className="hints-label">{t.searchIn}</span>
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
          <kbd>/</kbd> {t.focus}
        </span>
      </div>
    </div>
  )
}
