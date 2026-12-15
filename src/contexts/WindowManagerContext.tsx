import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface WindowState {
  id: string
  position: { x: number; y: number }
  zIndex: number
  isMinimized: boolean
  isFocused: boolean
}

interface WindowManagerContextType {
  windows: WindowState[]
  focusedWindow: string | null
  focusWindow: (id: string) => void
  updatePosition: (id: string, position: { x: number; y: number }) => void
  minimizeWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  addWindow: (window: WindowState) => void
}

const WindowManagerContext = createContext<WindowManagerContextType | undefined>(undefined)

export const WindowManagerProvider = ({ children }: { children: ReactNode }) => {
  const [windows, setWindows] = useState<WindowState[]>([
    {
      id: 'vibe-check',
      position: { x: 50, y: 50 },
      zIndex: 1,
      isMinimized: false,
      isFocused: false
    },
    {
      id: 'fun-wizard',
      position: { x: 350, y: 100 },
      zIndex: 2,
      isMinimized: false,
      isFocused: false
    },
    {
      id: 'fun-exe',
      position: { x: 370, y: 80 },
      zIndex: 3,
      isMinimized: false,
      isFocused: false
    },
    {
      id: 'daily-routine',
      position: { x: 100, y: 200 },
      zIndex: 4,
      isMinimized: false,
      isFocused: false
    },
    {
      id: 'my-world',
      position: { x: 50, y: 300 },
      zIndex: 5,
      isMinimized: false,
      isFocused: false
    },
    {
      id: 'rotating-globe',
      position: { x: 400, y: 400 },
      zIndex: 6,
      isMinimized: false,
      isFocused: false
    },
    {
      id: 'blog-list',
      position: { x: 200, y: 100 },
      zIndex: 7,
      isMinimized: false,
      isFocused: false
    }
  ])

  const [focusedWindow, setFocusedWindow] = useState<string | null>(null)

  const focusWindow = useCallback((id: string) => {
    setFocusedWindow(id)
    setWindows(prev => {
      const maxZIndex = Math.max(...prev.map(w => w.zIndex))
      return prev.map(window =>
        window.id === id
          ? { ...window, zIndex: maxZIndex + 1, isFocused: true }
          : { ...window, isFocused: false }
      )
    })
  }, [])

  const updatePosition = useCallback((id: string, position: { x: number; y: number }) => {
    setWindows(prev =>
      prev.map(window =>
        window.id === id ? { ...window, position } : window
      )
    )
  }, [])

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev =>
      prev.map(window =>
        window.id === id ? { ...window, isMinimized: true } : window
      )
    )
  }, [])

  const maximizeWindow = useCallback((id: string) => {
    setWindows(prev =>
      prev.map(window =>
        window.id === id ? { ...window, isMinimized: false } : window
      )
    )
  }, [])

  const addWindow = useCallback((window: WindowState) => {
    setWindows(prev => [...prev, window])
  }, [])

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        focusedWindow,
        focusWindow,
        updatePosition,
        minimizeWindow,
        maximizeWindow,
        addWindow
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  )
}

export const useWindowManager = () => {
  const context = useContext(WindowManagerContext)
  if (!context) {
    throw new Error('useWindowManager must be used within WindowManagerProvider')
  }
  return context
}
