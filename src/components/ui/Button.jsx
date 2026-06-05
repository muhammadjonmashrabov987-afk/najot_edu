// ─── Button ───────────────────────────────────────────────────────────────────
import styles from './Button.module.css'
import { IconSpinner } from './Icons'

/**
 * @param {'primary' | 'secondary' | 'ghost' | 'danger' | 'pink'} variant
 * @param {'sm' | 'md' | 'lg'} size
 * @param {boolean} loading
 * @param {boolean} fullWidth
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  style = {},
  ...rest
}) {
  const cls = [
    styles.btn,
    styles[variant],
    styles[size],
    fullWidth   ? styles.fullWidth : '',
    (loading || disabled) ? styles.disabled : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={loading || disabled}
      style={style}
      {...rest}
    >
      {loading && (
        <span className={styles.spinner}>
          <IconSpinner size={16} color="currentColor" />
        </span>
      )}
      <span className={loading ? styles.loadingText : ''}>{children}</span>
    </button>
  )
}
