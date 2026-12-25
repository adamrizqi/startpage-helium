import { Check, Target, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Language } from '../lib/i18n'
import { strings } from '../lib/i18n'

export type SaveState = 'idle' | 'saved' | 'error'

type Props = {
  value: string
  language: Language
  saveState: SaveState
  onChange: (value: string) => void
}

export function Scratchpad({ value, language, saveState, onChange }: Props) {
  const t = strings(language)
  const [open, setOpen] = useState(false)
  const areaRef = useRef<HTMLTextAreaElement>(null)

  // Tinggi mengikuti isi; saat tertutup tetap menampilkan beberapa baris catatan.
  useEffect(() => {
    const area = areaRef.current
    if (!area) return
    area.style.height = 'auto'
    const max = open ? 140 : 48
    area.style.height = `${Math.min(area.scrollHeight, max)}px`
  }, [value, open])

  const indicator: 'hidden' | 'saved' | 'error' =
    saveState === 'error' ? 'error' : open && saveState === 'saved' ? 'saved' : 'hidden'

  return (
    <aside
      className="scratchpad glass-panel"
      data-open={open}
      aria-label={t.scratchpadAria}
    >
      <div className="scratchpad-head">
        <span className="scratchpad-title">{t.scratchpadTitle}</span>
        <span
          className="save-state"
          data-state={indicator}
          aria-hidden={indicator === 'hidden'}
        >
          {indicator === 'error' ? (
            <>
              <TriangleAlert size={13} strokeWidth={2.2} aria-hidden="true" />
              {t.saveError}
            </>
          ) : (
            <>
              <Check size={13} strokeWidth={2.4} aria-hidden="true" />
              {t.saved}
            </>
          )}
        </span>
      </div>

      <div className="scratchpad-row">
        <Target className="scratchpad-icon" size={16} strokeWidth={1.8} aria-hidden="true" />
        <textarea
          ref={areaRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') event.currentTarget.blur()
            if (event.key === 'Enter' && !open) {
              event.preventDefault()
              setOpen(true)
            }
          }}
          rows={1}
          placeholder={t.scratchpadPlaceholder}
          aria-label={t.scratchpadTitle}
          spellCheck={false}
        />
      </div>
    </aside>
  )
}
