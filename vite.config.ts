import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  server: { fs: { deny: ['.env', '.env.*', '**/.git/**', '**/.previous-portfolio/**'] } },
  build: {
    rollupOptions: {
      input: ['index.html', 'projects/book-my-cook/index.html', 'projects/focuslock/index.html'],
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
