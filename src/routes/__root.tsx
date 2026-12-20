import { createRootRoute, Outlet, useMatchRoute } from '@tanstack/react-router'
import { Desktop } from '../components/Desktop'
import { NotFound } from '../components/NotFound'
import { SettingsProvider } from '../contexts/SettingsContext'
import { WindowManagerProvider } from '../contexts/WindowManagerContext'
import '98.css'
import '../styles/main.css'

const Layout = () => {
  const matchRoute = useMatchRoute()
  if (matchRoute({ to: '/blog' }) || matchRoute({ to: '/posts/$slug' })) return <Outlet />

  return (
    <Desktop>
      <Outlet />
    </Desktop>
  )
}

export const Route = createRootRoute({
  component: () => (
    <SettingsProvider>
      <WindowManagerProvider>
        <Layout />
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
