import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const srcPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  'src'
);

export default defineConfig(() => ({
  base: '/',
  resolve: {
    alias: {
      components: path.join(srcPath, 'components'),
      pages: path.join(srcPath, 'pages'),
      services: path.join(srcPath, 'services'),
      images: path.join(srcPath, 'images'),
      lib: path.join(srcPath, 'lib'),
      types: path.join(srcPath, 'types'),
      hooks: path.join(srcPath, 'hooks'),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
}));
