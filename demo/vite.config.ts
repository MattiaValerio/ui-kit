import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Percorsi relativi: la build funziona anche su GitHub Pages o in una sottocartella
  base: './',
  resolve: {
    // La demo importa '@mattiavalerio/ui-kit' come un progetto vero, ma legge i sorgenti:
    // le modifiche alla libreria si vedono subito, senza ribuild.
    alias: [
      { find: /^@mattiavalerio\/ui-kit\/(data-grid|date-pickers|scheduler|charts)$/, replacement: fileURLToPath(new URL('../src/x/$1.tsx', import.meta.url)) },
      { find: /^@mattiavalerio\/ui-kit$/, replacement: fileURLToPath(new URL('../src/index.ts', import.meta.url)) },
    ],
  },
  build: { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
