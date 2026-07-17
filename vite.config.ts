import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://legionn6462.github.io/Personal-Website/, so every asset
  // URL must be prefixed with the repo name — otherwise the built app requests
  // /assets/... from the domain root and 404s on GitHub Pages.
  base: '/Personal-Website/',
  plugins: [react(), tailwindcss()],
})
