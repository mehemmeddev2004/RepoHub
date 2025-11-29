import { defineConfig, loadEnv, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ mode }): UserConfig => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  const config: UserConfig = {
    // Base public path when served in development or production
    base: '/',
    
    // Development server configuration
    server: {
      port: 3000,
      open: true,
      strictPort: true,
      host: true,
    },

    // Build configuration
    build: {
      outDir: 'dist',
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
                return 'react-vendor';
              }
              if (id.includes('lodash') || id.includes('axios')) {
                return 'utility-vendor';
              }
              return 'vendor';
            }
          },
        },
      },
    },

    // CSS configuration is handled by postcss.config.cjs

    // Plugins
    plugins: [react()],

    // Resolve configuration
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },

    // Environment variables
    define: {
      'process.env': {}
    },
  };

  return config;
});
