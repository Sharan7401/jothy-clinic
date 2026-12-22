import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

function serveExactMirror(): Plugin {
  return {
    name: 'serve-exact-mirror',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url?.split('?')[0] ?? '/'
        const cleanUrl = rawUrl.length > 1 ? rawUrl.replace(/\/+$/, '') : rawUrl

        // Skip static asset prefixes
        if (
          cleanUrl.startsWith('/mirror/') ||
          cleanUrl.startsWith('/sites/') ||
          cleanUrl.startsWith('/@') ||
          cleanUrl.startsWith('/src/') ||
          cleanUrl.startsWith('/node_modules/')
        ) {
          return next()
        }

        const pagesDir = path.resolve(__dirname, 'public/pages')
        const targetFile =
          cleanUrl === '/' || cleanUrl === '/index.html'
            ? path.join(pagesDir, 'index.html')
            : path.join(pagesDir, `${cleanUrl.slice(1)}.html`)

        if (fs.existsSync(targetFile)) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(fs.readFileSync(targetFile, 'utf-8'))
          return
        }

        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [serveExactMirror(), react(), tailwindcss()],
})
