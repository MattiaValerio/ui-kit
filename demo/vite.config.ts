import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Percorsi relativi: la build funziona anche su GitHub Pages o in una sottocartella
  base: './',
  resolve: {
    // La demo importa '@mv/ui-kit' come un progetto vero, ma legge i sorgenti:
    // le modifiche alla libreria si vedono subito, senza ribuild.
    alias: { '@mv/ui-kit': fileURLToPath(new URL('../src/index.ts', import.meta.url)) },
  },
  build: { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
