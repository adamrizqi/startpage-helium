import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relatif untuk chrome-extension:// dan subpath; tanpa script inline (CSP MV3).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    modulePreload: false,
    cssCodeSplit: false,
  },
})
