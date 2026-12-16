import { createRootRoute, Outlet } from '@tanstack/react-router'
import { Desktop } from '../components/Desktop'
import { NotFound } from '../components/NotFound'
import { SettingsProvider } from '../contexts/SettingsContext'
import { WindowManagerProvider } from '../contexts/WindowManagerContext'
import '98.css'
import '../styles/main.css'

export const Route = createRootRoute({
  component: () => (
    <SettingsProvider>
      <WindowManagerProvider>
        <Desktop>
          <Outlet />
        </Desktop>
      </WindowManagerProvider>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="remove-black" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -255 -255 -255 0 1" result="black-pixels" />
          <feMorphology in="black-pixels" operator="dilate" radius="0.5" result="smoothed" />
          <feComposite in="SourceGraphic" in2="smoothed" operator="out" />
        </filter>
      </svg>
    </SettingsProvider>
  ),
  notFoundComponent: NotFound,
})
