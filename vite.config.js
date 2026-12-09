import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';
import { fileURLToPath, URL } from 'node:url';

// The production build is published from docs/ by GitHub Pages
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/js-sorcerer-ui-3/' : '/',
  plugins: [
    vue({
      template: {
        transformAssetUrls: {
          tags: {
            img: ['src'],
            'v-img': ['src', 'lazy-src'],
          },
        },
      },
    }),
    vuetify({ autoImport: true }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    sourcemap: true,
  },
  optimizeDeps: {
    // Vuetify components are imported on demand by vite-plugin-vuetify
    exclude: ['vuetify'],
  },
  server: {
    port: 8080,
  },
}));
