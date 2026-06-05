// ─── ManagementPage ───────────────────────────────────────────────────────────
// Shared layout shell used by every /management/* page.
// Provides: page title, breadcrumb trail, and a content area.
//
// Usage:
//   <ManagementPage title="Xonalar" subtitle="Optional subtitle">
//     <YourContent />
//   </ManagementPage>

import { Link, NavLink } from 'react-router-dom'
import { IconChevronRight } from '../ui/Icons'
import styles from './ManagementPage.module.css'

const HORIZONTAL_TABS = [
  { to: '/management/reasons',   label: 'Sabablar' },
  { to: '/management/roles',     label: 'Rollar' },
  { to: '/management/coin',      label: 'Coin' },
  { to: '/management/messages',  label: 'Xabar yuborish' },
  { to: '/management/audit',     label: 'Tekshiruv' },
]

/**
 * @param {string}        title     – page h1 heading
 * @param {string}        [subtitle]– optional subtitle below title
 * @param {React.ReactNode} children – page body content
 */
export default function ManagementPage({ title, subtitle, children }) {
  return (
    <div className={styles.page}>
      {/* Horizontal tab-row matching screenshot */}
      <div className={styles.horizontalTabsContainer} role="tablist">
        {HORIZONTAL_TABS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                styles.horizontalTabLink,
                isActive ? styles.horizontalTabLinkActive : ''
              ].filter(Boolean).join(' ')
            }
            role="tab"
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* ── Header ── */}
      <header className={styles.header}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/" className={styles.breadcrumbLink}>Asosiy</Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">
            <IconChevronRight size={13} />
          </span>
          <Link to="/management/courses" className={styles.breadcrumbLink}>
            Boshqarish
          </Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">
            <IconChevronRight size={13} />
          </span>
          <span className={styles.breadcrumbCurrent} aria-current="page">
            {title}
          </span>
        </nav>

        {/* Title row */}
        <div className={styles.titleRow}>
          <div>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className={styles.body}>
        {children ?? <EmptyState title={title} />}
      </div>
    </div>
  )
}

// ── Default empty state when no children passed ───────────────────────────────
function EmptyState({ title }) {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon} aria-hidden="true">
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none"
          stroke="var(--text-light)" strokeWidth="1.2"
          strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      </div>
      <h3 className={styles.emptyTitle}>{title} bo'limi</h3>
      <p className={styles.emptyDesc}>
        Bu sahifa tez orada to'ldiriladi.
      </p>
      <span className={styles.emptyBadge}>Ishlab chiqilmoqda</span>
    </div>
  )
}
