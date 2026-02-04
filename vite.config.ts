import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    strictPort: true,
    host: 'localhost',
    middlewareMode: false,
  },
  build: {
    outDir: 'dist/renderer',
    emptyOutDir: true,
  },
  esbuild: {
    target: 'esnext'
  }
})
