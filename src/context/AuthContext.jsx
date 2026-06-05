// ─── AuthContext ──────────────────────────────────────────────────────────────
import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { loginApi } from '../api/authApi'
import { storage }  from '../utils/storage'

const AuthContext = createContext(null)

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

// ── Token extractor ────────────────────────────────────────────────────────
// Handles every common response shape from .NET / Node / Laravel / Django APIs.
// The console.log in authApi.js will tell you which field your backend uses.
function extractToken(data) {
  if (!data) return null

  return (
    // Laravel / custom wrapper:  { data: { token: "..." } }
    data?.data?.token          ||
    // .NET IdentityServer / OAuth2:  { data: { access_token: "..." } }
    data?.data?.access_token   ||
    // .NET camelCase:  { data: { accessToken: "..." } }
    data?.data?.accessToken    ||
    // Flat shapes:
    data?.token                ||
    data?.access_token         ||
    data?.accessToken          ||
    // JWT field:
    data?.jwt                  ||
    // NestJS / Strapi:  { result: { token: "..." } }
    data?.result?.token        ||
    data?.result?.access_token ||
    // Django REST:  { key: "..." }
    data?.key                  ||
    null
  )
}

// ── User extractor ─────────────────────────────────────────────────────────
function extractUser(data, phone) {
  return (
    data?.data?.user  ||
    data?.user        ||
    data?.result?.user ||
    // If the token is at data.data level, the user may be a sibling
    (data?.data && typeof data.data === 'object' && !data.data.token
      ? data.data
      : null)
  ) || { phone }
}

export function AuthProvider({ children }) {
  const [token,   setToken]   = useState(() => storage.getToken())
  const [user,    setUser]    = useState(() => storage.getUser())
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const isAuthenticated = Boolean(token)

  // ── Login ─────────────────────────────────────────────────────────────────
  const login = useCallback(async (phone, password) => {
    setLoading(true)
    setError('')
    try {
      const data = await loginApi({ phone, password })

      const tk  = extractToken(data)
      const usr = extractUser(data, phone)

      // ── DEBUG: log what was extracted ──────────────────────────────────
      if (import.meta.env.DEV) {
        console.group('[AuthContext] Token extraction result')
        console.log('Extracted token :', tk ? `${tk.slice(0, 20)}...` : 'NULL ❌')
        console.log('Extracted user  :', usr)
        if (!tk) {
          console.warn(
            '[AuthContext] Could not find token. Full response was:\n',
            JSON.stringify(data, null, 2),
            '\nCheck authApi.js console output above to see exact field names.'
          )
        }
        console.groupEnd()
      }

      if (!tk) {
        throw new Error(
          "Serverdan token kelmadi. Iltimos qayta urinib ko'ring."
        )
      }

      storage.setToken(tk)
      storage.setUser(usr)
      setToken(tk)
      setUser(usr)
      return { success: true }

    } catch (err) {
      // Axios wraps HTTP errors; network errors have no response
      const msg =
        err?.response?.data?.message    ||
        err?.response?.data?.error      ||
        err?.response?.data?.title      ||  // ASP.NET ProblemDetails
        err?.message                    ||
        "Noma'lum xato yuz berdi"

      if (import.meta.env.DEV) {
        console.error('[AuthContext] Login failed:', {
          httpStatus : err?.response?.status,
          serverMsg  : err?.response?.data,
          clientMsg  : err?.message,
        })
      }

      setError(msg)
      return { success: false, error: msg }
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    storage.clear()
    setToken(null)
    setUser(null)
    setError('')
  }, [])

  // ── Cross-tab sync ────────────────────────────────────────────────────────
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'najot_edu_token' && !e.newValue) {
        setToken(null)
        setUser(null)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    clearError: () => setError(''),
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
