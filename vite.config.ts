import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // GitHub Pages compatibility
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  // Ensure the assets are served correctly
  assetsInclude: ['**/*.jpg', '**/*.gif', '**/*.png']
})
