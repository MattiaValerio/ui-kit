import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  // Le peer dependencies NON vanno incluse nel bundle: le fornisce il progetto che usa la libreria.
  external: [/^react/, /^@mui\//, /^@emotion\//],
});
