import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // relative asset paths so the build works on Vercel and as a static preview
  base: './',
  resolve: { preserveSymlinks: true },
});
