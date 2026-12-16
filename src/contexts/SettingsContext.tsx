import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export interface Settings {
  wallpaper: 'bliss' | 'teal'
  ripples: boolean
}

interface SettingsContextType {
  settings: Settings
  updateSettings: (changes: Partial<Settings>) => void
}

const STORAGE_KEY = 'settings'

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

const loadSettings = (): Settings => {
  let saved: Partial<Settings> | null = null
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
  } catch {
    // Storage can be blocked or corrupt; defaults still work
  }
  return {
    wallpaper: saved?.wallpaper === 'teal' ? 'teal' : 'bliss',
    ripples:
      typeof saved?.ripples === 'boolean'
        ? saved.ripples
        : !matchMedia('(prefers-reduced-motion: reduce)').matches,
  }
}

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState(loadSettings)
  const [isChanged, setIsChanged] = useState(false)

  // Defaults are not saved, so a later change to the system motion preference still counts
  useEffect(() => {
    if (!isChanged) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Settings then last only for this visit
    }
  }, [settings, isChanged])

  const updateSettings = (changes: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...changes }))
    setIsChanged(true)
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>{children}</SettingsContext.Provider>
  )
}

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider')
  }
  return context
}
