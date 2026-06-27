import { StrictMode } from 'react'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import ReactDOM from 'react-dom/client'
import '@hackernoon/pixel-icon-library/fonts/iconfont.css'

// Import the generated route tree
import { routeTree } from './react-router-root'

// Add Node.js polyfills for browser environment
import { Buffer } from 'buffer'
if (typeof window !== 'undefined') {
  // Buffer polyfill
  ;(window as any).Buffer = Buffer

  // Process polyfill
  ;(window as any).process = {
    env: {},
    version: 'v18.0.0',
  }

  // Global polyfill
  if (typeof (window as any).global === 'undefined') {
    ;(window as any).global = window
  }
}

// Create the router
const router = createRouter({ routeTree })

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// Render the app
const rootElement = document.getElementById('root')
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )
}
