import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    // Entry separate per MUI X: chi non le importa non deve installare i pacchetti X
    'data-grid': 'src/x/data-grid.tsx',
    'date-pickers': 'src/x/date-pickers.tsx',
    scheduler: 'src/x/scheduler.tsx',
    charts: 'src/x/charts.tsx',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  // Le peer dependencies NON vanno incluse nel bundle: le fornisce il progetto che usa la libreria.
  external: [/^react/, /^@mui\//, /^@emotion\//, /^dayjs/],
});
