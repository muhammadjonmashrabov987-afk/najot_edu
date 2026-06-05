import { useState, useRef, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import {
  IconHome, IconUsers, IconGift, IconManage, 
  IconChevronLeft, IconLogout, IconGroups, IconDiamond,
  IconMoliya, IconChevronDown,
  IconCourses, IconRooms, IconBranch, IconEmployees,
  IconReasons, IconRoles, IconCoin, IconMessage, IconFAQ, IconAudit
} from '../ui/Icons'
import styles from './Sidebar.module.css'

// ── Top-level nav items matching the NajotEdu screenshot (excluding Boshqarish) ──
const TOP_NAV = [
  { to: '/',            label: 'Asosiy',        Icon: IconHome,       end: true  },
  { to: '/teachers',    label: "O'qituvchilar", Icon: IconUsers,      end: false },
  { to: '/classes',     label: 'Guruhlar',      Icon: IconGroups,     end: false },
  { to: '/students',    label: 'Talabalar',     Icon: IconDiamond,    end: false },
  { to: '/gifts',       label: "Sovg'alar",     Icon: IconGift,       end: false },
  { to: '/finance',     label: 'Moliya',        Icon: IconMoliya,     end: false, isVip: true },
]

// ── Dropdown / Accordion Sub-Menu Items for Boshqarish ──────────────────────────
const SUB_MENU_ITEMS = [
  { to: '/management/courses',   label: 'Kurslar',        Icon: IconCourses },
  { to: '/management/rooms',     label: 'Xonalar',        Icon: IconRooms },
  { to: '/management/branches',  label: 'Filial',         Icon: IconBranch },
  { to: '/management/employees', label: 'Hodimlar',       Icon: IconEmployees },
  { to: '/management/reasons',   label: 'Sabablar',       Icon: IconReasons },
  { to: '/management/roles',     label: 'Rollar',         Icon: IconRoles },
  { to: '/management/coin',      label: 'Coin',           Icon: IconCoin },
  { to: '/management/messages',  label: 'Xabar Yuborish', Icon: IconMessage },
  { to: '/management/faq',       label: 'FAQ',            Icon: IconFAQ },
  { to: '/management/audit',     label: 'Tekshiruv',      Icon: IconAudit },
]

export default function Sidebar({ collapsed, onToggle, managementOpen, onToggleManagement, onCloseManagement }) {
  const { logout }   = useAuth()
  const navigate     = useNavigate()
  const location     = useLocation()

  const isManagementActive = location.pathname.startsWith('/management') || location.pathname.startsWith('/manage')

  // Toggle dropdown handler
  const handleToggleDropdown = (e) => {
    e.preventDefault()
    onToggleManagement()
    navigate('/management/courses')
  }

  // Keyboard navigation toggle (Space / Enter)
  const handleKeyDownDropdown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggleManagement()
      navigate('/management/courses')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}
      aria-label="Asosiy navigatsiya"
    >
      {/* ── NajotEdu Logo ── */}
      <div className={styles.logo}>
        <div className={styles.logoIcon} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#f59e0b" />
            <circle cx="12" cy="12" r="7" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="12" y="15.5" textAnchor="middle" fontSize="10"
              fill="white" fontWeight="900" fontFamily="Inter, sans-serif">N</text>
          </svg>
        </div>
        {!collapsed && <span className={styles.logoText}>EduCoin</span>}
      </div>

      {/* ── Collapse toggle ── */}
      <button
        className={styles.toggleBtn}
        onClick={onToggle}
        aria-label={collapsed ? 'Kengaytirish' : "Yig'ish"}
        title={collapsed ? 'Kengaytirish' : "Yig'ish"}
      >
        <span className={collapsed ? styles.toggleIconFlipped : ''}>
          <IconChevronLeft size={13} />
        </span>
      </button>

      {/* ── Navigation List ── */}
      <nav className={styles.nav} aria-label="Sahifalar">
        {TOP_NAV.map(({ to, label, Icon, end, isVip }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              [styles.navItem, isActive ? styles.navItemActive : ''].join(' ')
            }
            onClick={onCloseManagement} // Close other dropdown when another page is clicked
          >
            <span className={styles.navIcon}><Icon size={18} /></span>
            {!collapsed && <span className={styles.navLabel}>{label}</span>}
            {isVip && !collapsed && (
              <span className={styles.vipBadge}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b" style={{ display: 'block' }}>
                  <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
                  <path d="M5 20h14a2 2 0 0 0 2-2H3a2 2 0 0 0 2 2z" />
                </svg>
              </span>
            )}
          </NavLink>
        ))}

        {/* ── Boshqarish Side-Panel Submenu Toggle Item ── */}
        <div className={styles.accordionWrap}>
          <button
            data-testid="boshqarish-trigger"
            className={[
              styles.navItem,
              styles.accordionTrigger,
              isManagementActive ? styles.navItemActive : '',
              managementOpen ? styles.navItemOpen : ''
            ].filter(Boolean).join(' ')}
            onClick={handleToggleDropdown}
            onKeyDown={handleKeyDownDropdown}
            aria-haspopup="true"
            aria-expanded={managementOpen}
            aria-controls="boshqarish-panel"
            title={collapsed ? "Boshqarish" : undefined}
            style={{ width: 'calc(100% - 24px)' }}
          >
            <span className={styles.navIcon}><IconManage size={18} /></span>
            {!collapsed && <span className={styles.navLabel}>Boshqarish</span>}
            {!collapsed && (
              <span
                className={[
                  styles.accordionChevron,
                  managementOpen ? styles.accordionChevronOpen : ''
                ].filter(Boolean).join(' ')}
                style={{
                  display: 'flex',
                  transform: managementOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease'
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* ── Bottom Subscription Expired Alert Panel ── */}
      <div className={styles.bottom}>
        {!collapsed && (
          <div className={styles.obunaExpired}>
            <div className={styles.obunaExpiredHeader}>
              <div className={styles.bellIconWrap}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span className={styles.bellRedDot} />
              </div>
              <div className={styles.obunaExpiredTextWrap}>
                <span className={styles.obunaExpiredTitle}>Obuna</span>
                <span className={styles.obunaExpiredDesc}>Obunangiz tugagan</span>
              </div>
            </div>
            <button className={styles.obunaRenewBtn} onClick={() => navigate('/billing')}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ display: 'block' }}>
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
              <span>Obunani yangilash</span>
            </button>
          </div>
        )}

        <button
          className={styles.logoutBtn}
          onClick={handleLogout}
          title={collapsed ? 'Chiqish' : undefined}
          aria-label="Tizimdan chiqish"
        >
          <span className={styles.navIcon}><IconLogout size={18} /></span>
          {!collapsed && <span>Chiqish</span>}
        </button>
      </div>
    </aside>
  )
}
