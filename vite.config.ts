/* eslint-disable no-restricted-imports */

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { createSvgLoader } from './config/SvgLoader.ts'

export default defineConfig({
  plugins: [
    vue(),
    createSvgLoader(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
})
