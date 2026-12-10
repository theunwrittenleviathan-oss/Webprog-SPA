// Danly Dela Cruz - danlydelacruz@gmail.com
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base has to match the repo name or GitHub Pages shows a blank screen
export default defineConfig({
  base: '/Webprog-SPA/',
  plugins: [react(), tailwindcss()],
})
