import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, '.', '')
  return {
    base: environment.VITE_BASE_PATH || '/',
    plugins: [react()],
  }
})
