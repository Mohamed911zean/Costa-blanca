import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { createReadStream, existsSync } from 'fs'
import type { IncomingMessage, ServerResponse } from 'http'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id: string) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// Serve /assets/* and /menu-cost-blanca.pdf from project root during dev
function rootStaticPlugin() {
  const EXT_MIME: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.pdf': 'application/pdf',
  }

  return {
    name: 'root-static',
    configureServer(server: import('vite').ViteDevServer) {
      server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
        const url = (req.url || '').split('?')[0]
        const isAsset = url.startsWith('/assets/')
        const isPdf = url === '/menu-cost-blanca.pdf'

        if (isAsset || isPdf) {
          const filePath = path.resolve(__dirname, url.slice(1))
          if (existsSync(filePath)) {
            const ext = path.extname(filePath).toLowerCase()
            res.setHeader('Content-Type', EXT_MIME[ext] || 'application/octet-stream')
            res.setHeader('Cache-Control', 'public, max-age=3600')
            createReadStream(filePath).pipe(res)
            return
          }
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    rootStaticPlugin(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
