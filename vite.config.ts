import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const mo = (file: string) => fileURLToPath(new URL(`./src/mo/${file}`, import.meta.url));

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@mo-ui-kit/react/icons': mo('icons.ts'), '@mo-ui-kit/react': mo('index.ts') } },
});
