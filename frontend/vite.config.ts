import { defineConfig, type ProxyOptions } from 'vite'
import react from '@vitejs/plugin-react'

// Requests through the proxy are same-origin for the browser, so drop the
// Origin header; otherwise the backend CORS allowlist rejects preview domains (403).
type ProxyEvents = {
  on: (event: 'proxyReq', cb: (proxyReq: { removeHeader: (name: string) => void }) => void) => void
}

const backendProxy: ProxyOptions = {
  target: 'http://localhost:8080',
  configure: (proxy) => {
    ;(proxy as unknown as ProxyEvents).on('proxyReq', (proxyReq) => {
      proxyReq.removeHeader('origin')
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Allow access through Cloudflare quick tunnels used for preview
    allowedHosts: ['.trycloudflare.com'],
    // Same-origin proxy so the browser never needs to reach the backend directly
    proxy: {
      '/api': backendProxy,
      '/health': backendProxy,
    },
  },
})
