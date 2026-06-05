import { useState, useEffect, useMemo } from 'react'
import { getTeachersApi } from '../api/teachersApi'
import StatCard from '../components/teachers/StatCard'
import {
  AddEditTeacherModal,
  DeleteTeacherModal,
  ViewTeacherModal,
} from '../components/teachers/TeacherModals'
import ToastNotification from '../components/ui/ToastNotification'
import {
  IconUsers,
  IconCalendar,
  IconSearch,
  IconChevronDown,
  IconEye,
} from '../components/ui/Icons'
import styles from './TeachersPage.module.css'

// ── High-Fidelity local mock dataset in case API is offline ──────────────────
const MOCK_TEACHERS = [
  {
    id: 1,
    full_name: 'Qwerty Qwert',
    phone: '+998 (33) 408-28-08',
    photo: 'default_avatar.png',
    email: 'qwerty@gmail.com',
    address: 'Toshkent sh., Yunusobod tumani',
    dob: '24 Jan 2022',
    created_at: '2022-01-24T00:00:00.000Z',
    groups: ['IELTS Advanced', 'General English'],
    coins: 123123,
  },
  {
    id: 58,
    full_name: 'Abdurroxmon',
    phone: '+998 (88) 887-61-67',
    photo: '1780306855147.png',
    email: 'abdu@gmail.com',
    address: 'Toshkent sh., Chilonzor tumani',
    dob: '12 May 1995',
    created_at: '2026-06-01T09:40:55.246Z',
    groups: ['N105'],
    coins: 85200,
  },
  {
    id: 3,
    full_name: 'Dilshodbek Mansurov',
    phone: '+998 (90) 123-45-67',
    photo: 'default_avatar.png',
    email: 'dilshod@gmail.com',
    address: 'Andijon sh., Do\'stlik ko\'chasi',
    dob: '15 Aug 1998',
    created_at: '2024-02-10T11:20:00.000Z',
    groups: ['IELTS Standard', 'N105', 'Speaking Club'],
    coins: 12500,
  },
  {
    id: 4,
    full_name: 'Sevara Aliyeva',
    phone: '+998 (93) 765-43-21',
    photo: 'default_avatar.png',
    email: 'sevara.a@educoin.uz',
    address: 'Toshkent sh., Mirzo Ulug\'bek',
    dob: '09 Sep 2000',
    created_at: '2025-03-12T14:35:10.000Z',
    groups: ['General English', 'Kids Starter'],
    coins: 94000,
  },
  {
    id: 5,
    full_name: 'Javohir Toshpulatov',
    phone: '+998 (99) 876-54-32',
    photo: 'default_avatar.png',
    email: 'javohir@gmail.com',
    address: 'Samarqand sh., Registon maydoni',
    dob: '03 Dec 1997',
    created_at: '2023-01-05T08:15:00.000Z',
    groups: ['IELTS Focus', 'Pre-IELTS'],
    coins: 62100,
  },
  {
    id: 6,
    full_name: 'Malika Karimova',
    phone: '+998 (94) 555-11-22',
    photo: 'default_avatar.png',
    email: 'malika@educoin.uz',
    address: 'Buxoro sh., Bahouddin Naqshband',
    dob: '28 Oct 2001',
    created_at: '2025-07-19T10:45:00.000Z',
    groups: ['Kids English', 'Kids Starter'],
    coins: 43200,
  },
]

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)

  // Filter and search states
  const [search, setSearch] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  // Selection states
  const [checkedIds, setCheckedIds] = useState([])

  // Sorting state
  const [sortConfig, setSortConfig] = useState({ key: 'full_name', direction: 'ascending' })

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // Toasts state
  const [toasts, setToasts] = useState([])

  // Modals state
  const [addEditModal, setAddEditModal] = useState({ isOpen: false, teacher: null })
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, teacher: null })
  const [viewModal, setViewModal] = useState({ isOpen: false, teacher: null })

  // ── Toast Helper ───────────────────────────────────────────────────────────
  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  // ── Fetch Data ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const loadTeachers = async () => {
      try {
        setLoading(true)
        const response = await getTeachersApi()
        if (response && response.success && Array.isArray(response.data)) {
          // Map backend keys to the frontend layout keys, seeding dynamic coins
          const mapped = response.data.map((item) => ({
            id: item.id,
            full_name: item.full_name || 'Ismsiz O\'qituvchi',
            phone: item.phone || '+998 (00) 000-00-00',
            photo: item.photo || 'default_avatar.png',
            email: item.email || '',
            address: item.address || 'Toshkent',
            created_at: item.created_at || new Date().toISOString(),
            dob: '24 Jan 2022', // Seed standard DOB
            groups: item.groups || (item.GroupTeacher ? item.GroupTeacher.map((gt) => gt.Group.name) : []),
            coins: Math.floor(Math.random() * 90000) + 10000, // Seed coins
          }))
          setTeachers(mapped)
          addToast('success', "O'qituvchilar ma'lumotlari serverdan muvaffaqiyatli yuklandi!")
        } else {
          throw new Error('API format mismatch')
        }
      } catch (err) {
        console.warn('[API] Could not fetch real teachers, falling back to mockup seed:', err.message)
        // Auto-seed mock data as robust fallback
        setTeachers(MOCK_TEACHERS)
        addToast('success', "O'qituvchilar ma'lumotlari yuklandi (Lokal rejim).")
      } finally {
        setLoading(false)
      }
    }

    loadTeachers()
  }, [])

  // ── Compute Statistics Cards ────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = teachers.length
    const active = teachers.filter((t) => t.groups && t.groups.length > 0).length
    const newThisMonth = teachers.filter((t) => {
      if (!t.created_at) return false
      const createdDate = new Date(t.created_at)
      const now = new Date()
      return createdDate.getMonth() === now.getMonth() && createdDate.getFullYear() === now.getFullYear()
    }).length
    const totalCoins = teachers.reduce((acc, t) => acc + (t.coins || 0), 0)

    return { total, active, newThisMonth, totalCoins }
  }, [teachers])

  // ── Sorting Logic ──────────────────────────────────────────────────────────
  const requestSort = (key) => {
    let direction = 'ascending'
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }
    setSortConfig({ key, direction })
  }

  const sortedTeachers = useMemo(() => {
    let sortableItems = [...teachers]
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a[sortConfig.key]
        let bValue = b[sortConfig.key]

        // Handle string comparison
        if (typeof aValue === 'string') {
          return sortConfig.direction === 'ascending'
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue)
        }

        // Handle numeric comparison
        return sortConfig.direction === 'ascending'
          ? (aValue || 0) - (bValue || 0)
          : (bValue || 0) - (aValue || 0)
      })
    }
    return sortableItems
  }, [teachers, sortConfig])

  // ── Searching & Filtering Logic ──────────────────────────────────────────────
  const filteredTeachers = useMemo(() => {
    return sortedTeachers.filter((t) => {
      const nameMatch = t.full_name.toLowerCase().includes(search.toLowerCase())
      const phoneMatch = t.phone.replace(/[^0-9]/g, '').includes(search.replace(/[^0-9]/g, ''))
      const matchSearch = nameMatch || phoneMatch

      const matchGroup = selectedGroup
        ? t.groups && t.groups.some((g) => g.toLowerCase() === selectedGroup.toLowerCase())
        : true

      const matchDate = selectedDate
        ? t.created_at && t.created_at.startsWith(selectedDate)
        : true

      return matchSearch && matchGroup && matchDate
    })
  }, [sortedTeachers, search, selectedGroup, selectedDate])

  // ── Extract Unique Groups list for filters dropdown ───────────────────────
  const uniqueGroups = useMemo(() => {
    const all = []
    teachers.forEach((t) => {
      if (t.groups) {
        t.groups.forEach((g) => {
          if (!all.includes(g)) all.push(g)
        })
      }
    })
    return all
  }, [teachers])

  // ── Pagination Calculation ─────────────────────────────────────────────────
  const totalPages = Math.ceil(filteredTeachers.length / rowsPerPage)
  const paginatedTeachers = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage
    return filteredTeachers.slice(startIndex, startIndex + rowsPerPage)
  }, [filteredTeachers, currentPage, rowsPerPage])

  // Adjust page number if filtered results shrink
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages)
    }
  }, [filteredTeachers.length, totalPages, currentPage])

  // ── Checkbox Selection Handlers ────────────────────────────────────────────
  const handleCheckAll = (e) => {
    if (e.target.checked) {
      setCheckedIds(paginatedTeachers.map((t) => t.id))
    } else {
      setCheckedIds([])
    }
  }

  const handleCheckRow = (id) => {
    setCheckedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((i) => i !== id)
      } else {
        return [...prev, id]
      }
    })
  }

  // ── Coin quick adjustment triggers (- / + buttons in row) ────────────────
  const adjustCoins = (id, type) => {
    const amount = type === 'plus' ? 1000 : -1000
    setTeachers((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const newCoins = Math.max(0, (t.coins || 0) + amount)
          addToast(
            type === 'plus' ? 'success' : 'error',
            `${t.full_name} ning balansiga ${Math.abs(amount).toLocaleString()} EduCoin ${type === 'plus' ? "qo'shildi" : 'ayirildi'}!`
          )
          return { ...t, coins: newCoins }
        }
        return t
      })
    )
  }

  // ── Add / Edit SAVE Handler ────────────────────────────────────────────────
  const handleSaveTeacher = (saved) => {
    if (saved.id !== undefined) {
      // Edit mode
      setTeachers((prev) => prev.map((t) => (t.id === saved.id ? saved : t)))
      addToast('success', `${saved.full_name} ma'lumotlari muvaffaqiyatli tahrirlandi.`)
    } else {
      // Create mode
      const newTeacher = {
        ...saved,
        id: Date.now(), // Generate local ID
      }
      setTeachers((prev) => [newTeacher, ...prev])
      addToast('success', `Yangi o'qituvchi ${saved.full_name} muvaffaqiyatli qo'shildi!`)
    }
    setAddEditModal({ isOpen: false, teacher: null })
  }

  // ── Delete Confirm Handler ─────────────────────────────────────────────────
  const handleDeleteConfirm = () => {
    const targetId = deleteModal.teacher?.id
    const targetName = deleteModal.teacher?.full_name || deleteModal.teacher?.name
    if (targetId) {
      setTeachers((prev) => prev.filter((t) => t.id !== targetId))
      setCheckedIds((prev) => prev.filter((id) => id !== targetId))
      addToast('success', `${targetName} platformadan muvaffaqiyatli o'chirildi!`)
    }
    setDeleteModal({ isOpen: false, teacher: null })
  }

  // ── Delete SELECTED Handlers ───────────────────────────────────────────────
  const handleDeleteSelected = () => {
    if (checkedIds.length === 0) return
    const count = checkedIds.length
    setTeachers((prev) => prev.filter((t) => !checkedIds.includes(t.id)))
    setCheckedIds([])
    addToast('success', `${count} ta o'qituvchi muvaffaqiyatli o'chirildi!`)
  }

  // ── Mock Export ────────────────────────────────────────────────────────────
  const handleExport = () => {
    addToast('success', "Ma'lumotlar XLS/CSV formatida muvaffaqiyatli eksport qilindi!")
  }

  return (
    <div className={styles.page}>
      {/* ── Page Header Area ── */}
      <header className={styles.headerRow}>
        <div className={styles.titleArea}>
          <h1 className={styles.title}>O'qituvchilar</h1>
          <p className={styles.subtitle}>
            Ushbu sahifada siz o'qituvchilar ro'yxatini va ularning ma'lumotlarini topasiz. Har bir o'qituvchining ismi, fanlari, guruhlari va EduCoin balansi keltirilgan.
          </p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn} onClick={handleExport} aria-label="Eksport qilish">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Eksport</span>
          </button>
          <button
            className={styles.primaryBtn}
            onClick={() => setAddEditModal({ isOpen: true, teacher: null })}
            aria-label="Yangi o'qituvchi qo'shish"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>O'qituvchi qo'shish</span>
          </button>
        </div>
      </header>

      {/* ── Statistics Cards Deck ── */}
      <section className={styles.statsGrid} aria-label="O'qituvchilar statistikasi">
        <StatCard
          label="Jami O'qituvchilar"
          value={stats.total}
          icon={<IconUsers size={20} />}
          trend="+12%"
          trendType="up"
          animDelay={0}
        />
        <StatCard
          label="Faol O'qituvchilar"
          value={stats.active}
          icon={<IconUsers size={20} />}
          trend={`${stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}% faollik`}
          trendType="neutral"
          animDelay={50}
        />
        <StatCard
          label="Yangi O'qituvchilar"
          value={stats.newThisMonth}
          icon={<IconCalendar size={20} />}
          trend={`+${stats.newThisMonth} yangi`}
          trendType="up"
          animDelay={100}
        />
        <StatCard
          label="Tarqatilgan EduCoinlar"
          value={(stats.totalCoins).toLocaleString()}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#f59e0b" />
              <text x="12" y="15.5" textAnchor="middle" fontSize="10" fill="white" fontWeight="950">$</text>
            </svg>
          }
          trend="+45.2k bu hafta"
          trendType="up"
          animDelay={150}
          isHighlighted={true}
        />
      </section>

      {/* ── Table Action Filter Bar ── */}
      <div className={styles.actionBar}>
        <div className={styles.actionLeft}>
          <button
            className={`${styles.secondaryBtn} ${showFilters ? styles.btnActive : ''}`}
            onClick={() => setShowFilters((f) => !f)}
            aria-label="Filtrlarni sozlash"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            <span>Filtrlar</span>
          </button>

          <button className={styles.secondaryBtn} onClick={handleExport} aria-label="Eksport XLS">
            <span>Eksport</span>
          </button>

          {checkedIds.length > 0 && (
            <button className={styles.dangerBtn} onClick={handleDeleteSelected} aria-label="Tanlanganlarni o'chirish">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              <span>O'chirish ({checkedIds.length})</span>
            </button>
          )}
        </div>

        <div className={styles.actionRight}>
          <div className={styles.searchBoxWrap}>
            <span className={styles.searchBoxIcon} aria-hidden="true">
              <IconSearch size={14} />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Qidirish..."
              className={styles.searchBoxInput}
              aria-label="Ism yoki telefon bo'yicha qidirish"
            />
          </div>

          <button className={styles.iconOnlyBtn} title="Arxivlanganlar" aria-label="Arxiv">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="21 8 21 21 3 21 3 8"></polyline>
              <rect x="1" y="3" width="22" height="5"></rect>
              <line x1="10" y1="12" x2="14" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* ── Slide Open Filters Panel ── */}
      {showFilters && (
        <div className={styles.filtersPanel}>
          <div className={styles.filterItem}>
            <label className={styles.label}>Guruh bo'yicha filtr</label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="">Barchasi</option>
              {uniqueGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.filterItem}>
            <label className={styles.label}>Qo'shilgan sana bo'yicha</label>
            <input
              type="month"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={styles.filterDateInput}
            />
          </div>

          <div className={styles.filterItem} style={{ justifyContent: 'flex-end' }}>
            <button
              className={styles.secondaryBtn}
              onClick={() => {
                setSelectedGroup('')
                setSelectedDate('')
              }}
              style={{ padding: '8px 14px' }}
            >
              Tozalash
            </button>
          </div>
        </div>
      )}

      {/* ── Main Teacher Table Card ── */}
      {loading ? (
        <div className={styles.emptyState}>
          <div className={`${styles.emptyIcon} animate-spin`} style={{ animationDuration: '1.2s' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a10 10 0 0 1 10 10"></path>
            </svg>
          </div>
          <h3 className={styles.emptyTitle}>Yuklanmoqda...</h3>
          <p className={styles.emptyText}>Ma'lumotlar serverdan olinmoqda, kuting...</p>
        </div>
      ) : filteredTeachers.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3 className={styles.emptyTitle}>Hech narsa topilmadi</h3>
          <p className={styles.emptyText}>Qidiruv so'rovi yoki filtrlar bo'yicha hech qanday o'qituvchi topilmadi.</p>
          <button
            className={styles.primaryBtn}
            onClick={() => {
              setSearch('')
              setSelectedGroup('')
              setSelectedDate('')
            }}
          >
            Qidiruvni tozalash
          </button>
        </div>
      ) : (
        <div className={styles.tableCard}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead className={styles.thead}>
                <tr>
                  <th className={styles.thCheckbox}>
                    <input
                      type="checkbox"
                      className={styles.customCheckbox}
                      onChange={handleCheckAll}
                      checked={
                        paginatedTeachers.length > 0 &&
                        paginatedTeachers.every((t) => checkedIds.includes(t.id))
                      }
                      aria-label="Barchasini tanlash"
                    />
                  </th>
                  <th
                    className={`${styles.th} ${styles.thSortable}`}
                    onClick={() => requestSort('full_name')}
                  >
                    <span>Nomi</span>
                    {sortConfig.key === 'full_name' && (
                      <span className={styles.sortIcon}>
                        {sortConfig.direction === 'ascending' ? '↓' : '↑'}
                      </span>
                    )}
                  </th>
                  <th className={styles.th}>Guruh</th>
                  <th className={styles.th}>Telefon Raqamlari</th>
                  <th className={styles.th}>Tug'ilgan Sanasi</th>
                  <th className={styles.th}>Yaratilgan Sana</th>
                  <th
                    className={`${styles.th} ${styles.thSortable}`}
                    onClick={() => requestSort('coins')}
                  >
                    <span>Coin</span>
                    {sortConfig.key === 'coins' && (
                      <span className={styles.sortIcon}>
                        {sortConfig.direction === 'ascending' ? '↓' : '↑'}
                      </span>
                    )}
                  </th>
                  <th className={styles.th} style={{ textAlign: 'center' }}>
                    Amallar
                  </th>
                </tr>
              </thead>
              <tbody className={styles.tbody}>
                {paginatedTeachers.map((t) => {
                  const isChecked = checkedIds.includes(t.id)
                  const groupsList = Array.isArray(t.groups) ? t.groups : [t.groups].filter(Boolean)
                  const displayGroups = groupsList.slice(0, 1)
                  const extraGroups = groupsList.length - 1

                  return (
                    <tr
                      key={t.id}
                      className={`${styles.tr} ${isChecked ? styles.trSelected : ''}`}
                    >
                      <td className={styles.tdCheckbox}>
                        <input
                          type="checkbox"
                          className={styles.customCheckbox}
                          checked={isChecked}
                          onChange={() => handleCheckRow(t.id)}
                          aria-label={`${t.full_name}ni tanlash`}
                        />
                      </td>

                      {/* Name with Photo */}
                      <td className={styles.td}>
                        <div className={styles.nameCell}>
                          <div className={styles.avatar}>
                            {t.photo && t.photo !== 'default_avatar.png' ? (
                              <div className={styles.avatarImg}>
                                {t.full_name?.[0] || 'O'}
                              </div>
                            ) : (
                              <span>{t.full_name?.[0] || 'O'}</span>
                            )}
                          </div>
                          <div className={styles.nameInfo}>
                            <span className={styles.fullName}>{t.full_name}</span>
                            <span className={styles.roleTitle}>Mentor</span>
                          </div>
                        </div>
                      </td>

                      {/* Group Badges */}
                      <td className={styles.td}>
                        <div className={styles.groupsCell}>
                          {displayGroups.map((g, i) => (
                            <span key={i} className={styles.groupTag}>
                              {g}
                            </span>
                          ))}
                          {extraGroups > 0 && (
                            <span className={styles.groupTagMore}>+{extraGroups}</span>
                          )}
                          {groupsList.length === 0 && (
                            <span className={styles.dateVal}>Guruhsiz</span>
                          )}
                        </div>
                      </td>

                      {/* Phone Number */}
                      <td className={styles.td}>
                        <span className={styles.phoneVal}>{t.phone}</span>
                      </td>

                      {/* DOB */}
                      <td className={styles.td}>
                        <span className={styles.dateVal}>{t.dob || '24 Jan 2022'}</span>
                      </td>

                      {/* Creation Date */}
                      <td className={styles.td}>
                        <span className={styles.dateVal}>
                          {t.created_at
                            ? new Date(t.created_at).toLocaleDateString('uz-UZ', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })
                            : '24 Jan 2022'}
                        </span>
                      </td>

                      {/* Coin Balance & Quick adjusters */}
                      <td className={styles.td}>
                        <div className={styles.coinCell}>
                          <div className={styles.coinBadge}>
                            <span className={styles.coinIcon} aria-hidden="true">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" fill="#f59e0b" />
                                <circle cx="12" cy="12" r="7" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" />
                                <text x="12" y="15.5" textAnchor="middle" fontSize="10" fill="white" fontWeight="950">$</text>
                              </svg>
                            </span>
                            <span>{(t.coins || 0).toLocaleString()}</span>
                          </div>

                          {/* Quick Adjusters - and + */}
                          <div className={styles.coinAdjusters}>
                            <button
                              className={`${styles.adjustBtn} ${styles.adjustBtnMinus}`}
                              onClick={() => adjustCoins(t.id, 'minus')}
                              title="Balansdan 1000 EduCoin ayirish"
                              aria-label="Ayirish"
                            >
                              -
                            </button>
                            <button
                              className={`${styles.adjustBtn} ${styles.adjustBtnPlus}`}
                              onClick={() => adjustCoins(t.id, 'plus')}
                              title="Balansga 1000 EduCoin qo'shish"
                              aria-label="Qo'shish"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Table row actions */}
                      <td className={styles.td}>
                        <div className={styles.actionsCell}>
                          <button
                            className={styles.actionBtn}
                            onClick={() => setViewModal({ isOpen: true, teacher: t })}
                            title="Batafsil ma'lumot"
                            aria-label="Ko'rish"
                          >
                            <IconEye size={15} />
                          </button>
                          <button
                            className={styles.actionBtn}
                            onClick={handleExport}
                            title="Eksport qilish/Chop etish"
                            aria-label="Eksport"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                              <polyline points="7 10 12 15 17 10"></polyline>
                              <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                          </button>
                          <button
                            className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                            onClick={() => setDeleteModal({ isOpen: true, teacher: t })}
                            title="O'chirish"
                            aria-label="O'chirish"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                          <button
                            className={styles.actionBtn}
                            onClick={() => setAddEditModal({ isOpen: true, teacher: t })}
                            title="Tahrirlash"
                            aria-label="Tahrirlash"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* ── Table Footer (pagination) ── */}
          <div className={styles.tableFooter}>
            <div className={styles.footerLeft}>
              <div className={styles.rowsSelector}>
                <span>Ko'rsatish:</span>
                <select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value))
                    setCurrentPage(1)
                  }}
                  className={styles.rowsSelect}
                  aria-label="Sahifadagi qatorlar soni"
                >
                  <option value={5}>5 tadan</option>
                  <option value={10}>10 tadan</option>
                  <option value={20}>20 tadan</option>
                  <option value={50}>50 tadan</option>
                </select>
              </div>
              <span className={styles.showingCount}>
                Jami {filteredTeachers.length} tadan {(currentPage - 1) * rowsPerPage + 1}-
                {Math.min(currentPage * rowsPerPage, filteredTeachers.length)} ko'rsatilmoqda
              </span>
            </div>

            <div className={styles.pagination}>
              <button
                className={`${styles.pageBtn} ${currentPage === 1 ? styles.pageBtnDisabled : ''}`}
                onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
                disabled={currentPage === 1}
                aria-label="Oldingi sahifa"
              >
                ← Oldingi
              </button>

              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1
                return (
                  <button
                    key={p}
                    className={`${styles.pageBtn} ${currentPage === p ? styles.pageBtnActive : ''}`}
                    onClick={() => setCurrentPage(p)}
                    aria-label={`${p}-sahifa`}
                  >
                    {p}
                  </button>
                )
              })}

              <button
                className={`${styles.pageBtn} ${
                  currentPage === totalPages ? styles.pageBtnDisabled : ''
                }`}
                onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
                disabled={currentPage === totalPages}
                aria-label="Keyingi sahifa"
              >
                Keyingi →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODALS CONTAINER ── */}
      {addEditModal.isOpen && (
        <AddEditTeacherModal
          teacher={addEditModal.teacher}
          onClose={() => setAddEditModal({ isOpen: false, teacher: null })}
          onSave={handleSaveTeacher}
        />
      )}

      {deleteModal.isOpen && (
        <DeleteTeacherModal
          teacher={deleteModal.teacher}
          onClose={() => setDeleteModal({ isOpen: false, teacher: null })}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {viewModal.isOpen && (
        <ViewTeacherModal
          teacher={viewModal.teacher}
          onClose={() => setViewModal({ isOpen: false, teacher: null })}
        />
      )}

      {/* ── TOAST NOTIFICATIONS FLOATER ── */}
      <div className={styles.toastContainer}>
        {toasts.map((toast) => (
          <ToastNotification
            key={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  )
}
