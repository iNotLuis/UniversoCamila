import { defineConfig } from 'vite';

export default defineConfig({
  // base: './' asegura que todas las rutas sean relativas para que funcione en github.io
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    open: true,
    watch: {
      usePolling: true,
      interval: 350
    }
  }
});