// vite.config.ts
import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react-swc"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 8080,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/document-service': {
        target: 'https://docservice.lhkmedia.io',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/document-service/, '/api'),
        configure: (proxy, _options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            // Add API key to all Document Service requests
            proxyReq.setHeader('X-API-Key', 'LhkM3d1a_S3cur3_AP1_K3y_2025_Pr0duct10n_x7Y9');
          });
        }
      }
    }
  },
})