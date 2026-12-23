import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { ROUTES } from './src/routes.ts'

// Écrit un index.html par page (et un 404.html) pour que chaque adresse
// fonctionne aussi sur un hébergement statique sans règle de réécriture.
const staticRoutes = (): Plugin => ({
  name: 'rek-static-routes',
  apply: 'build',
  closeBundle() {
    for (const path of Object.values(ROUTES)) {
      if (path === '/') continue
      mkdirSync(`dist${path}`, { recursive: true })
      copyFileSync('dist/index.html', `dist${path}/index.html`)
    }
    copyFileSync('dist/index.html', 'dist/404.html')
  },
})

export default defineConfig({
  plugins: [react(), staticRoutes()],
  // 127.0.0.1 : joignable depuis Windows via http://localhost quand on travaille dans WSL.
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
})
