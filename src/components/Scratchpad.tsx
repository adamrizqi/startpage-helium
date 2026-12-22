import { Check, Target } from 'lucide-react'
import { useEffect, useState } from 'react'

type Props = {
  value: string
  onChange: (value: string) => void
}

export function Scratchpad({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const [savedValue, setSavedValue] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const timeout = window.setTimeout(() => setSavedValue(value), 700)
    return () => window.clearTimeout(timeout)
  }, [value, open])

  const saved = open && savedValue === value

  return (
    <aside className="scratchpad glass-panel" data-open={open} aria-label="Catatan kilat">
      <div className="scratchpad-head" aria-hidden={!open}>
        <span className="scratchpad-title">Fokus hari ini</span>
        <span className="save-state" data-visible={saved}>
          <Check size={12} strokeWidth={2.4} aria-hidden="true" />
          Tersimpan
        </span>
      </div>

      <div className="scratchpad-row">
        <Target className="scratchpad-icon" size={16} strokeWidth={1.8} aria-hidden="true" />
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setOpen(false)
            setSavedValue(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') event.currentTarget.blur()
            if (event.key === 'Enter' && !open) {
              event.preventDefault()
              setOpen(true)
            }
          }}
          rows={1}
          placeholder="Fokus hari ini — klik untuk menulis…"
          aria-label="Fokus hari ini"
          spellCheck={false}
        />
      </div>
    </aside>
  )
}
