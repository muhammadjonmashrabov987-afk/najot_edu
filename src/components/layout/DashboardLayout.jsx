import { useState, useRef, useEffect } from 'react'
import { Outlet, useLocation, NavLink } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar  from './Navbar'
import {
  IconChevronLeft, IconChevronRight,
  IconCourses, IconRooms, IconBranch, IconEmployees,
  IconReasons, IconRoles, IconCoin, IconMessage, IconFAQ, IconAudit
} from '../ui/Icons'
import styles  from './DashboardLayout.module.css'

// ── Secondary Sub-Navigation items for /management ────────────────────────────
const SUB_NAV = [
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

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [subSidebarOpen, setSubSidebarOpen] = useState(true)
  const [managementOpen, setManagementOpen] = useState(false)
  
  const dropdownRef = useRef(null)
  const location = useLocation()

  const isManagement = location.pathname.startsWith('/management') || location.pathname.startsWith('/manage')

  // Close floating panel on outside clicks
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // Prevent race condition: do not close if clicking Boshqarish button itself (handled by toggle)
        if (!event.target.closest('[data-testid="boshqarish-trigger"]')) {
          setManagementOpen(false)
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close floating panel on Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setManagementOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Automatically close floating panel on route change
  useEffect(() => {
    setManagementOpen(false)
  }, [location.pathname])

  return (
    <div className={styles.layout}>
      {/* Mobile overlay */}
      {!collapsed && (
        <div
          className={styles.overlay}
          onClick={() => setCollapsed(true)}
          aria-hidden="true"
        />
      )}

      {/* Main Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        managementOpen={managementOpen}
        onToggleManagement={() => setManagementOpen((o) => !o)}
        onCloseManagement={() => setManagementOpen(false)}
      />

      {/* Floating Modal-Style Submenu Panel (Adjacent to Sidebar) */}
      {managementOpen && (
        <div
          ref={dropdownRef}
          className={[
            styles.modalPanel,
            collapsed ? styles.modalPanelCollapsed : ''
          ].filter(Boolean).join(' ')}
          id="boshqarish-panel"
          role="menu"
        >
          <div className={styles.modalPanelHeader}>
            <span className={styles.modalPanelTitle}>Boshqarish</span>
          </div>
          <div className={styles.modalPanelBody}>
            {SUB_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    styles.modalPanelItem,
                    isActive ? styles.modalPanelItemActive : ''
                  ].filter(Boolean).join(' ')
                }
                role="menuitem"
                onClick={() => setManagementOpen(false)}
              >
                <span className={styles.subSidebarIcon}><item.Icon size={14} /></span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}

      {/* Secondary Management Sub-Sidebar */}
      {isManagement && (
        <aside
          className={[
            styles.subSidebar,
            !subSidebarOpen ? styles.subSidebarCollapsed : ''
          ].filter(Boolean).join(' ')}
          aria-label="Boshqarish sub-navigatsiyasi"
        >
          <div className={styles.subSidebarHeader}>
            <span className={styles.subSidebarTitle}>Menu</span>
            <button
              className={styles.subSidebarCloseBtn}
              onClick={() => setSubSidebarOpen(false)}
              title="Menuni yopish"
              aria-label="Yopish"
            >
              <IconChevronLeft size={12} color="var(--primary)" strokeWidth={2.5} />
            </button>
          </div>
          <nav className={styles.subSidebarNav} aria-label="Boshqarish bo'limlari">
            {SUB_NAV.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  [
                    styles.subSidebarItem,
                    isActive ? styles.subSidebarItemActive : ''
                  ].filter(Boolean).join(' ')
                }
              >
                <span className={styles.subSidebarIcon}><Icon size={15} /></span>
                <span className={styles.subSidebarLabel}>{label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>
      )}

      {/* Floating Expand Handle for Sub-Sidebar if closed */}
      {isManagement && !subSidebarOpen && (
        <button
          className={styles.expandHandle}
          onClick={() => setSubSidebarOpen(true)}
          title="Menuni ochish"
          aria-label="Ochish"
        >
          <IconChevronRight size={12} color="var(--primary)" strokeWidth={2.5} />
        </button>
      )}

      {/* Main Body */}
      <div className={styles.body}>
        <Navbar
          sidebarCollapsed={collapsed}
          onToggleSidebar={() => setCollapsed((c) => !c)}
        />
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
