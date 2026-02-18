import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // If you have existing aliases, keep this

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Your existing aliases, e.g.:
      react: path.resolve(__dirname, './node_modules/react'),
      'react-dom': path.resolve(__dirname, './node_modules/react-dom'),
    },
  },
  define: {
    global: 'window', // Polyfill 'global' to point to 'window'
  },
});