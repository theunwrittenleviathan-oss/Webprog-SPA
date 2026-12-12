// Danly Dela Cruz, danlydelacruz@gmail.com
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base MUST match the GitHub repo name or the live (I made an error and site shows a blank screen otherwise)
export default defineConfig({
  base: '/Webprog-SPA/',
  plugins: [react(), tailwindcss()],
})
