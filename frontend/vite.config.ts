import path from 'path'
import {tanstackRouter} from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  envDir: process.cwd(),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },},
  plugins: [tanstackRouter(), tailwindcss(), react()],
})
