import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Separa o código das bibliotecas (node_modules) do código da sua aplicação
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  }
})