import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  root: 'src',
  publicDir: '../public',
  plugins: [react()],
  server: { fs: { deny: ['.env', '.env.*', '**/.git/**', '**/.previous-portfolio/**'] } },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: ['src/index.html', 'src/projects/book-my-cook/index.html', 'src/projects/focuslock/index.html'],
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (id.includes('/node_modules/three/build/three.core')) return 'three-core';
          if (id.includes('/node_modules/three/build/')) return 'three';
          if (id.includes('/node_modules/@react-three/fiber/')) return 'fiber';
          if (id.includes('/node_modules/postprocessing/')) return 'effects';
        },
      },
    },
  },
});
