import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE is set automatically by the GitHub Actions workflow (e.g. /my-repo/).
// Locally it is '/' so `npm run dev` works as normal.
export default defineConfig({
  base: process.env.VITE_BASE || '/company/',
  plugins: [react()]
  
})
