import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { processMarkdown } from './src/blog/utils/markdownProcessor'

// Parsing at build time keeps the markdown toolchain out of the browser bundle
const markdown: Plugin = {
  name: 'markdown',
  enforce: 'pre',
  async transform(source, id) {
    if (!id.endsWith('.md')) return
    return { code: `export default ${JSON.stringify(await processMarkdown(source))}`, map: null }
  },
}

// On the live site the demo shares our origin, which its workers need
const proxy = { '/soul-flame-cv': { target: 'https://ja0n.github.io', changeOrigin: true } }

export default defineConfig({
  server: { proxy },
  preview: { proxy },
  plugins: [markdown, react()],
  // react-draggable reads this while dragging and there is no `process` in the browser
  define: { 'process.env.DRAGGABLE_DEBUG': 'false' },
})
