// ─── Navbar ───────────────────────────────────────────────────────────────────
import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import {
  IconSearch, IconChevronDown, IconMoon, IconSun,
  IconBell, IconMenu, IconX, IconCalendar,
} from '../ui/Icons'
import styles from './Navbar.module.css'

const LANGUAGES = [
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский'   },
  { code: 'en', label: 'English'   },
]

/**
 * @param {boolean}    sidebarCollapsed
 * @param {() => void} onToggleSidebar
 */
export default function Navbar({ sidebarCollapsed, onToggleSidebar }) {
  const { user } = useAuth()

  const [searchVal,  setSearchVal]  = useState('')
  const [lang,       setLang]       = useState('uz')
  const [darkMode,   setDarkMode]   = useState(false)
  const [showLang,   setShowLang]   = useState(false)
  const [hasNotif,   setHasNotif]   = useState(true)

  const langRef = useRef(null)

  // Close language dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setShowLang(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Derive avatar initials
  const displayName = user?.name || user?.first_name || user?.phone || 'U'
  const initials    = displayName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const currentLang = LANGUAGES.find((l) => l.code === lang)

  return (
    <header className={styles.navbar} role="banner">
      {/* Mobile: hamburger */}
      <button
        className={`${styles.mobileMenu} show-mobile`}
        onClick={onToggleSidebar}
        aria-label="Menyuni ochish"
      >
        {sidebarCollapsed ? <IconMenu /> : <IconX />}
      </button>

      {/* Quick Action buttons from mockup */}
      <div className={`${styles.quickActions} hide-mobile`}>
        <button className={styles.quickActionBtn} title="Taqvim" aria-label="Taqvim">
          <IconCalendar size={16} />
        </button>
        <button className={styles.quickActionBtn} title="Yangi qo'shish" aria-label="Yangi qo'shish">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>

      {/* Search */}
      <div className={styles.searchWrap} role="search">
        <label htmlFor="global-search" className="sr-only">Qidirish</label>
        <span className={styles.searchIcon} aria-hidden="true">
          <IconSearch size={15} />
        </span>
        <input
          id="global-search"
          type="search"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          placeholder="Qidirish..."
          className={styles.searchInput}
          autoComplete="off"
        />
      </div>

      {/* Right controls */}
      <div className={styles.controls}>

        {/* Branch dropdown */}
        <div className={`${styles.branchWrap} hide-mobile`}>
          <button className={styles.branchBtn}>
            <span>AICoder markazi</span>
            <span style={{ display: 'flex', marginLeft: '4px' }}>
              <IconChevronDown size={12} />
            </span>
          </button>
        </div>

        {/* Language selector */}
        <div className={styles.langWrap} ref={langRef}>
          <button
            className={styles.langBtn}
            onClick={() => setShowLang((s) => !s)}
            aria-haspopup="listbox"
            aria-expanded={showLang}
            aria-label={`Til: ${currentLang?.label}`}
          >
            <span>{currentLang?.label}</span>
            <span className={`${styles.langChevron} ${showLang ? styles.langChevronOpen : ''}`}>
              <IconChevronDown size={13} />
            </span>
          </button>

          {showLang && (
            <ul className={styles.langMenu} role="listbox" aria-label="Tilni tanlang">
              {LANGUAGES.map((l) => (
                <li key={l.code} role="option" aria-selected={l.code === lang}>
                  <button
                    className={`${styles.langOption} ${l.code === lang ? styles.langOptionActive : ''}`}
                    onClick={() => { setLang(l.code); setShowLang(false) }}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Dark mode toggle */}
        <button
          className={`${styles.iconBtn} ${darkMode ? styles.iconBtnActive : ''}`}
          onClick={() => setDarkMode((d) => !d)}
          aria-label={darkMode ? 'Kunduzgi rejim' : 'Tungi rejim'}
          aria-pressed={darkMode}
        >
          {darkMode ? <IconSun size={17} /> : <IconMoon size={17} />}
        </button>

        {/* Notifications */}
        <button
          className={styles.iconBtn}
          aria-label={`Bildirishnomalar${hasNotif ? ' (yangi bor)' : ''}`}
          onClick={() => setHasNotif(false)}
          style={{ position: 'relative' }}
        >
          <IconBell size={17} />
          {hasNotif && <span className={styles.badge} aria-hidden="true" />}
        </button>

        {/* Avatar */}
        <div
          className={styles.avatar}
          title={displayName}
          aria-label={`Profil: ${displayName}`}
          role="img"
        >
          {initials}
        </div>

      </div>
    </header>
  )
}
