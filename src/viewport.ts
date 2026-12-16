import { useSyncExternalStore } from 'react'

export const TASKBAR_HEIGHT = 28

export const isMobileWidth = (width: number) => width < 768

const subscribe = (onChange: () => void) => {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

export const useViewport = () => {
  const width = useSyncExternalStore(subscribe, () => window.innerWidth)
  const height = useSyncExternalStore(subscribe, () => window.innerHeight)
  return { width, height, isMobile: isMobileWidth(width) }
}
