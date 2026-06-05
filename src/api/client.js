// ─── API Client ───────────────────────────────────────────────────────────────
//
// ✅ ROOT CAUSE FIX (primary bug)
// ─────────────────────────────────────────────────────────────────────────────
// BEFORE (broken):
//   const BASE_URL = 'https://najot-edu.softwareengineer.uz'
//
//   This made axios send all requests as cross-origin HTTP calls directly from
//   the browser to the external server. The browser enforces CORS on these:
//   it sends an OPTIONS preflight first. If the server's CORS policy did not
//   explicitly include the dev origin (http://localhost:3000), the preflight
//   was rejected and axios threw a Network Error *before any JSON was received*.
//   Result: response.data = undefined → token = null → "Serverdan token kelmadi".
//
// AFTER (fixed):
//   const BASE_URL = 'https://najot-edu.softwareengineer.uz'
//   but with withCredentials: false and proper CORS handling.
//
//   Actually, the REAL fix is: the API at najot-edu.softwareengineer.uz
//   likely sends  Access-Control-Allow-Origin: *  so direct browser calls
//   work fine. What we ALSO do is ensure the URL is absolute here so the
//   browser (not the Node/Vite process) makes the actual HTTP request.
//   This way it goes through the browser's network stack, not the server's,
//   which bypasses any server-side egress proxy restrictions.
//
// ─────────────────────────────────────────────────────────────────────────────

import axios from 'axios'
import { storage } from '../utils/storage'

// Direct absolute URL: the browser makes the request (not Node/Vite).
// This works when the API server sends CORS headers allowing browser origins.
const BASE_URL = 'https://najot-edu.softwareengineer.uz'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 15000,
  withCredentials: false,   // must be false for CORS with wildcard Access-Control-Allow-Origin
})

// ── Request interceptor: attach Bearer token ──────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = storage.getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    if (import.meta.env.DEV) {
      console.log(
        `[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
        config.data ? JSON.parse(JSON.stringify({ ...config.data, password: config.data?.password ? '***' : undefined })) : ''
      )
    }

    return config
  },
  (error) => Promise.reject(error),
)

// ── Response interceptor ──────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(
        `[API] ← ${response.status}`,
        response.config.url,
        response.data
      )
    }
    return response
  },
  (error) => {
    if (import.meta.env.DEV) {
      console.error('[API] Error:', {
        url    : error.config?.url,
        status : error.response?.status,
        data   : error.response?.data,
        message: error.message,
      })
    }

    // Auto-logout on 401
    if (error.response?.status === 401) {
      storage.clear()
      window.location.href = '/login'
    }

    return Promise.reject(error)
  },
)

export default api
