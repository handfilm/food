import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ command }) => ({
  root: __dirname,
  base: command === 'build' ? '/bts/' : '/',
  publicDir: false,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'flatten-bts-html',
      enforce: 'post',
      generateBundle(_opts, bundle) {
        for (const chunk of Object.values(bundle)) {
          if (chunk.fileName.endsWith('src/bts/index.html')) {
            chunk.fileName = 'index.html';
          }
        }
      },
    },
  ],
  build: {
    outDir: path.resolve(__dirname, 'bts'),
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/bts/index.html'),
    },
  },
}));
