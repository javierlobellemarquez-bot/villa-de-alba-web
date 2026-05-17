import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/n8n-proxy': {
        target: 'https://n8n2.lobelleia.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/n8n-proxy/, ''),
        secure: false,
        timeout: 60000, // 60 segundos por si la IA es lenta
        proxyTimeout: 60000,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('proxy error', err);
          });
        }
      }
    }
  }
});
