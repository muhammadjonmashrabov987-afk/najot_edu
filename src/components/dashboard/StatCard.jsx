// ─── StatCard ─────────────────────────────────────────────────────────────────
import styles from './StatCard.module.css'

/**
 * Dashboard statistic card.
 * @param {React.ReactNode} icon   - Icon element
 * @param {string}  label          - Card label (e.g. "Sinflar")
 * @param {number}  value          - Stat number
 * @param {number}  [animDelay=0]  - CSS animation delay in ms
 */
export default function StatCard({ icon, label, value, animDelay = 0 }) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${animDelay}ms` }}
    >
      <div className={styles.iconWrap} aria-hidden="true">
        {icon}
      </div>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value ?? 0}</span>
    </div>
  )
}
