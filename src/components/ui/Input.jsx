// ─── Input ────────────────────────────────────────────────────────────────────
import { useState, forwardRef } from 'react'
import { IconEye, IconEyeOff } from './Icons'
import styles from './Input.module.css'

const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    type = 'text',
    placeholder,
    value,
    onChange,
    onBlur,
    name,
    id,
    autoComplete,
    prefix,
    suffix,
    disabled = false,
    required = false,
    className = '',
  },
  ref,
) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType  = isPassword ? (showPassword ? 'text' : 'password') : type
  const inputId    = id || name

  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}

      <div className={`${styles.inputWrap} ${error ? styles.hasError : ''} ${disabled ? styles.disabled : ''}`}>
        {prefix && <span className={styles.prefix}>{prefix}</span>}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          required={required}
          className={styles.input}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.eyeBtn}
            onClick={() => setShowPassword((s) => !s)}
            tabIndex={-1}
            aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko\'rsatish'}
          >
            {showPassword ? <IconEyeOff size={16} /> : <IconEye size={16} />}
          </button>
        )}

        {suffix && !isPassword && <span className={styles.suffix}>{suffix}</span>}
      </div>

      {error && (
        <p id={`${inputId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
    </div>
  )
})

export default Input
