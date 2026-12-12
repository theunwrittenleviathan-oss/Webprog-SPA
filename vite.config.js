// Danly Dela Cruz, danlydelacruz@gmail.com
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Webprog-SPA/',
  plugins: [react(), tailwindcss()],
})
