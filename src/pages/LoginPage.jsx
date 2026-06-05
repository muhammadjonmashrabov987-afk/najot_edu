// ─── LoginPage ────────────────────────────────────────────────────────────────
import loginImage from "../assets/login.png";
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth }  from '../hooks/useAuth'
import Input        from '../components/ui/Input'
import Button       from '../components/ui/Button'
import styles       from './LoginPage.module.css'

// ── Validation ────────────────────────────────────────────────────────────────
// FIX #3: Removed digit-stripping from the phone/login field.
// The field labelled "Login" in the design may accept a username string,
// not just digits. Validation now only checks non-empty.
function validate(fields) {
  const errors = {}

  if (!fields.phone.trim()) {
    errors.phone = 'Login maydonini to\'ldiring'
  }

  if (!fields.password) {
    errors.password = 'Parolni kiriting'
  } else if (fields.password.length < 4) {
    errors.password = 'Kamida 4 ta belgi'
  }

  return errors
}

export default function LoginPage() {
  const { login, loading, error: apiError, clearError } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const returnTo  = location.state?.from || '/'

  const [fields,  setFields]  = useState({ phone: '', password: '' })
  const [errors,  setErrors]  = useState({})
  const [animate, setAnimate] = useState(false)

  // Entrance animation
  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 60)
    return () => clearTimeout(t)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name])  setErrors((prev) => ({ ...prev, [name]: '' }))
    if (apiError)      clearError()
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()

    const errs = validate(fields)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})

    // FIX #3: Send the login value exactly as entered — do NOT strip non-digits.
    // The API example uses a numeric phone, but the field is labelled "Login"
    // so it may also accept alphanumeric usernames.
    const result = await login(fields.phone.trim(), fields.password)

    if (result.success) {
      navigate(returnTo, { replace: true })
    }
  }

  return (
    <div className={styles.page}>

      {/* ── LEFT – illustration panel ── */}
      <section
        className={`${styles.left} ${animate ? styles.leftIn : ''}`}
        aria-hidden="true"
      >
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <div className={styles.circle3} />

          <img
          src={loginImage}
          alt="Login"
          className={styles.illustration}
        />
      </section>

      {/* ── RIGHT – form panel ── */}
      <section
        className={`${styles.right} ${animate ? styles.rightIn : ''}`}
        aria-label="Kirish formasi"
      >
        <div className={styles.formCard}>
          {/* University name */}
          <p className={styles.uniName}>
            MUHAMMAD AL-XORAZMIY NOMIDAGI<br />
            TOSHKENT AXBOROT TEXNOLOGIYALARI<br />
            UNIVERSITETI
          </p>

          {/* Logo */}
          <div className={styles.logoWrap} aria-hidden="true">
            <svg width="44" height="44" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="17" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1"/>
              <path d="M20 5 L35 14 L35 27 Q20 36 5 27 L5 14 Z"
                fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.44)" strokeWidth="1.2"/>
              <circle cx="20" cy="20" r="5" fill="rgba(255,255,255,0.65)"/>
              <path d="M14 20 L20 10 L26 20" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" fill="none"/>
            </svg>
          </div>

          {/* Heading */}
          <h1 className={styles.heading}>LEARNING MANAGEMENT SYSTEM</h1>

          {/* Form */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <Input
              label="Login"
              name="phone"
              value={fields.phone}
              onChange={handleChange}
              placeholder="Loginni kiriting"
              error={errors.phone}
              autoComplete="username"
              required
            />

            <Input
              label="Parol"
              name="password"
              type="password"
              value={fields.password}
              onChange={handleChange}
              placeholder="Parolni kiriting"
              error={errors.password}
              autoComplete="current-password"
              required
            />

            {/* API error banner */}
            {apiError && (
              <div className={styles.apiError} role="alert" aria-live="assertive">
                <span className={styles.apiErrorIcon} aria-hidden="true">⚠</span>
                {apiError}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              style={{ marginTop: 4 }}
            >
              {loading ? 'Kirilmoqda...' : 'Kirish'}
            </Button>
          </form>
        </div>

        <footer className={styles.footer}>
          Copyright © 2021 of Tashkent University of Information Technologies
        </footer>
      </section>
    </div>
  )
}
