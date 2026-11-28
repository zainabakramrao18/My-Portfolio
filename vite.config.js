import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo at /My-Portfolio/.
// If you move to a custom domain or a user site (username.github.io), change base to '/'.
export default defineConfig({
  base: '/My-Portfolio/',
  plugins: [react()],
})
