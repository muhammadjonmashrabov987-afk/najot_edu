import styles from './StatCard.module.css'

export default function StatCard({ icon, label, value, trend, trendType = 'up', animDelay = 0, isHighlighted = false }) {
  const isUp = trendType === 'up'
  const isDown = trendType === 'down'

  return (
    <div 
      className={`${styles.card} ${isHighlighted ? styles.highlightedCard : ''}`}
      style={{ animationDelay: `${animDelay}ms` }}
    >
      <div className={styles.topRow}>
        <span className={styles.label}>{label}</span>
        <div className={`${styles.iconWrap} ${isHighlighted ? styles.highlightedIcon : ''}`} aria-hidden="true">
          {icon}
        </div>
      </div>
      
      <div className={styles.mainRow}>
        <span className={styles.value}>{value}</span>
      </div>

      {trend && (
        <div className={styles.bottomRow}>
          <span className={`${styles.trendBadge} ${isUp ? styles.trendUp : isDown ? styles.trendDown : styles.trendNeutral}`}>
            {isUp && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            )}
            {isDown && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="7" x2="17" y2="17"></line>
                <polyline points="17 7 17 17 7 17"></polyline>
              </svg>
            )}
            <span>{trend}</span>
          </span>
          <span className={styles.trendPeriod}>o'tgan oyga nisbatan</span>
        </div>
      )}
    </div>
  )
}
