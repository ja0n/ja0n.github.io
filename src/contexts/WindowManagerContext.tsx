import { createContext, useContext, useReducer, Dispatch, ReactNode } from 'react'
import { getFocusedId, windowReducer, WindowAction, WindowState } from './windowReducer'
import { isMobileWidth } from '../viewport'
import { windowDefs } from '../windows'

interface WindowManagerContextType {
  windows: WindowState[]
  focusedId: string | null
  dispatch: Dispatch<WindowAction>
}

const WindowManagerContext = createContext<WindowManagerContextType | undefined>(undefined)

const createInitialState = (): WindowState[] => {
  const { innerWidth, innerHeight } = window
  return windowDefs.map(({ id, defaultPosition, openByDefault = false, opensMaximized = false }, index) => ({
    id,
    position: {
      x: Math.round(defaultPosition.x * innerWidth),
      y: Math.round(defaultPosition.y * innerHeight),
    },
    zIndex: id === 'my-world' ? windowDefs.length + 1 : index + 1,
    isOpen: openByDefault && (!isMobileWidth(innerWidth) || id === 'my-world'),
    isMinimized: false,
    isMaximized: opensMaximized,
    opensMaximized,
  }))
}

export const WindowManagerProvider = ({ children }: { children: ReactNode }) => {
  const [windows, dispatch] = useReducer(windowReducer, undefined, createInitialState)

  return (
    <WindowManagerContext.Provider value={{ windows, focusedId: getFocusedId(windows), dispatch }}>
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
