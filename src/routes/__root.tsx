import { createRootRoute, Outlet } from '@tanstack/react-router'
import { WindowManagerProvider } from '../contexts/WindowManagerContext'
import '98.css/style.css'
import '../styles/main.css'

export const Route = createRootRoute({
  component: () => (
    <WindowManagerProvider>
      <html lang="en">
        <head>
          <title>0blivion</title>
          <meta name="description" content="Welcome 0blivion" />
          <meta name="author" content="ja0n" />
        </head>
        <body>
          <Outlet />
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <filter id="remove-black" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -255 -255 -255 0 1" result="black-pixels" />
              <feMorphology in="black-pixels" operator="dilate" radius="0.5" result="smoothed" />
              <feComposite in="SourceGraphic" in2="smoothed" operator="out" />
            </filter>
          </svg>
        </body>
      </html>
    </WindowManagerProvider>
  ),
})
