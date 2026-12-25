import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react'
import { HeroCapsule } from './components/HeroCapsule'
import { QuickLinks } from './components/QuickLinks'
import { Scratchpad, type SaveState } from './components/Scratchpad'
import { SettingsPanel } from './components/SettingsPanel'
import { TopBar } from './components/TopBar'
import {
  clearBackground,
  loadBackground,
  saveBackground,
} from './lib/background'
import {
  loadSettings,
  saveSettings,
  wallpaperById,
  type Settings,
} from './lib/preferences'

export default function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [background, setBackground] = useState<string | null>(loadBackground)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [now, setNow] = useState(() => new Date())

  const wallpaper = useMemo(
    () => wallpaperById(settings.wallpaper),
    [settings.wallpaper],
  )

  const closeSettings = useCallback(() => setSettingsOpen(false), [])

  const changeBackground = useCallback((next: string | null): boolean => {
    if (next === null) {
      clearBackground()
      setBackground(null)
      return true
    }
    if (!saveBackground(next)) return false
    setBackground(next)
    return true
  }, [])

  useEffect(() => {
    let timer = 0

    const tick = () => {
      setNow(new Date())
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 10)
    }

    timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 10)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    setSaveState('idle')
    const timer = window.setTimeout(() => {
      setSaveState(saveSettings(settings) ? 'saved' : 'error')
    }, 200)
    return () => window.clearTimeout(timer)
  }, [settings])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat) return
      if (event.key !== ',' || event.altKey) return
      if (settingsOpen) return

      const target = event.target
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      const modified = event.ctrlKey || event.metaKey
      if (typing && !modified) return

      event.preventDefault()
      setSettingsOpen(true)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [settingsOpen])

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', wallpaper.base)
  }, [wallpaper.base])

  useEffect(() => {
    document.documentElement.lang = settings.language
  }, [settings.language])

  const themeStyle = {
    '--bg-base': wallpaper.base,
    '--glow-a': wallpaper.a,
    '--glow-b': wallpaper.b,
    '--glow-c': wallpaper.c,
    '--accent': settings.accent,
  } as CSSProperties

  return (
    <div className="app" style={themeStyle}>
      <div className="bg-mesh" aria-hidden="true" />
      {background && (
        <img className="bg-custom" src={background} alt="" aria-hidden="true" />
      )}
      <div className="bg-grain" aria-hidden="true" />
      <div className="bg-vignette" aria-hidden="true" />

      <TopBar
        now={now}
        location={settings.location}
        language={settings.language}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main
        className="stage"
        data-offset={settings.offsetX !== 0 || settings.offsetY !== 0 ? 'true' : undefined}
        style={
          {
            '--offset-x': `${settings.offsetX}px`,
            '--offset-y': `${settings.offsetY}px`,
          } as CSSProperties
        }
      >
        <HeroCapsule
          now={now}
          showSeconds={settings.showSeconds}
          language={settings.language}
        />
        <QuickLinks
          links={settings.links}
          language={settings.language}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      </main>

      <Scratchpad
        value={settings.goal}
        language={settings.language}
        saveState={saveState}
        onChange={(goal) =>
          setSettings((current) => ({ ...current, goal }))
        }
      />

      <SettingsPanel
        open={settingsOpen}
        settings={settings}
        background={background}
        onChange={setSettings}
        onBackgroundChange={changeBackground}
        onClose={closeSettings}
      />
    </div>
  )
}
