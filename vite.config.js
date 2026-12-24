import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Bibliothèques séparées : elles restent en cache quand seul le contenu change
      output: { manualChunks: { react: ['react', 'react-dom'], motion: ['framer-motion', 'lenis'] } },
    },
  },
})
