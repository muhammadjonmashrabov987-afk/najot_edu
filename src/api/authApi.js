// ─── Auth API ─────────────────────────────────────────────────────────────────
import api from './client'

/**
 * Login with phone and password.
 *
 * POST /api/v1/auth/login
 * Body: { phone: string, password: string }
 *
 * The raw axios response.data is returned so AuthContext can inspect
 * every possible field name the backend might use for the token.
 */
export const loginApi = async ({ phone, password }) => {
  const response = await api.post('/api/v1/auth/login', { phone, password })

  // ── DEBUG: log the full server response so you can see the exact shape ──
  // Remove or guard with import.meta.env.DEV in production.
  if (import.meta.env.DEV) {
    console.group('[AuthAPI] POST /api/v1/auth/login')
    console.log('→ Request body :', { phone, password: '***' })
    console.log('← HTTP status  :', response.status)
    console.log('← Response data:', JSON.stringify(response.data, null, 2))
    console.groupEnd()
  }

  return response.data
}

/**
 * Get current user profile.
 * GET /api/v1/auth/me
 */
export const getMeApi = async () => {
  const response = await api.get('/api/v1/auth/me')
  return response.data
}
