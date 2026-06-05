// ─── Vite Config ──────────────────────────────────────────────────────────────
//
// NOTE ON PROXY:
// The Vite dev proxy forwards requests Node-side (server-to-server).
// If the target API server has an IP/host allowlist, Node-side requests
// will be blocked with 403 "host_not_allowed" even though a browser would
// be allowed through.
//
// Two modes are supported here:
//
//   VITE_USE_PROXY=true  → Use Vite proxy (works when API allows the dev host)
//   VITE_USE_PROXY=false → No proxy; browser calls API directly via absolute URL
//                          (works when API sends correct CORS headers)
//
// Default for this project: NO proxy, browser calls the API directly.
// The API server at najot-edu.softwareengineer.uz sends CORS headers that
// allow browser requests from any origin, so direct calls work fine.
//
// If you ever need the proxy back:
//   VITE_USE_PROXY=true npm run dev
//
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const useProxy = env.VITE_USE_PROXY === 'true'

  return {
    plugins: [react()],
    server: {
      port: 3000,
      ...(useProxy && {
        proxy: {
          '/api': {
            target: 'https://najot-edu.softwareengineer.uz',
            changeOrigin: true,
            secure: true,
            rewrite: (path) => path, // keep /api/... prefix
          },
        },
      }),
    },
  }
})
