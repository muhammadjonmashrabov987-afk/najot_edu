import { useState, useEffect, useMemo, useRef } from 'react'
import { getStudentsApi } from '../api/studentsApi'
import { ViewStudentModal, DeleteStudentModal } from '../components/students/StudentModals'
import ToastNotification from '../components/ui/ToastNotification'
import { IconSearch, IconChevronDown, IconEye } from '../components/ui/Icons'
import styles from './StudentsPage.module.css'

// ── Realistic Mock Student Seeds ─────────────────────────────────────────────
const MOCK_STUDENTS = [
  {
    id: 1,
    full_name: 'Ali Valiyev',
    phone: '+998976541223',
    email: 'ali@gmail.com',
    dob: '12.12.2010',
    address: 'Sirdaryo',
    created_at: '2026-05-12T00:00:00.000Z',
    groups: ['N26', 'n105'],
  },
  {
    id: 2,
    full_name: 'Salim Qodirov',
    phone: '+998977777777',
    email: 'salim@gmail.com',
    dob: '14.01.2007',
    address: 'Buxoro',
    created_at: '2026-05-14T00:00:00.000Z',
    groups: ['n105'],
  },
  {
    id: 3,
    full_name: 'Bobur',
    phone: '+998999999999',
    email: 'bobur@gmail.com',
    dob: '14.03.2002',
    address: 'Toshkent',
    created_at: '2026-05-14T00:00:00.000Z',
    groups: ['n105'],
  },
  {
    id: 4,
    full_name: 'Qodir Salimov',
    phone: '+998911111111',
    email: 'qodir@gmail.com',
    dob: '29.04.2026',
    address: "O'zbekcha",
    created_at: '2026-05-14T00:00:00.000Z',
    groups: ['n105'],
  },
]

// Helper to format ISO date strings into dd.mm.yyyy
const formatDate = (dateStr) => {
  if (!dateStr) return '12.12.2010'
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return dateStr
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    return `${day}.${month}.${year}`
  } catch (e) {
    return dateStr
  }
}

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  // Filters & searches
  const [search, setSearch] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  // Checkbox selections
  const [checkedIds, setCheckedIds] = useState([])

  // Columns sorting
  const [sortConfig, setSortConfig] = useState({ key: 'full_name', direction: 'ascending' })

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // Floating notifications
  const [toasts, setToasts] = useState([])

  // Modal dialog states
  const [viewModal, setViewModal] = useState({ isOpen: false, student: null })
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, student: null })

  // ── RIGHT SIDE SLIDE-OUT DRAWER STATE ──────────────────────────────────────
  const [drawer, setDrawer] = useState({ isOpen: false, student: null })

  // Drawer Form fields state
  const [formFio, setFormFio] = useState('')
  const [formPhone, setFormPhone] = useState('')
  const [formEmail, setFormEmail] = useState('')
  const [formDob, setFormDob] = useState('')
  const [formAddress, setFormAddress] = useState('')
  const [formPassword, setFormPassword] = useState('')
  const [formGroups, setFormGroups] = useState('')

  // ── Toast Alerts triggers ──────────────────────────────────────────────────
  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  // ── Fetch Data ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const loadStudents = async () => {
      try {
        setLoading(true)
        const response = await getStudentsApi()
        if (response && response.success && Array.isArray(response.data)) {
          const mapped = response.data.map((item) => ({
            id: item.id,
            full_name: item.full_name || 'Ismsiz Talaba',
            phone: item.phone || '+998000000000',
            email: item.email || '',
            dob: item.birth_date ? formatDate(item.birth_date) : '12.12.2010',
            address: item.address || 'Toshkent',
            created_at: item.created_at || new Date().toISOString(),
            groups: Array.isArray(item.groups)
              ? item.groups.map(g => typeof g === 'object' && g !== null ? (g.name || g.Group?.name || '') : g).filter(Boolean)
              : [],
          }))
          setStudents(mapped)
          addToast('success', "Talabalar ma'lumotlari serverdan yuklandi!")
        } else {
          throw new Error('API format mismatch')
        }
      } catch (err) {
        console.warn('[API] Could not fetch real students, seeding local mockup backup:', err.message)
        setStudents(MOCK_STUDENTS)
        addToast('success', "Talabalar ma'lumotlari yuklandi (Lokal rejim).")
      } finally {
        setLoading(false)
      }
    }

    loadStudents()
  }, [])

  // ── Open Drawer (Add/Edit) Handlers ────────────────────────────────────────
  const openDrawer = (studentObj = null) => {
    if (studentObj) {
      setDrawer({ isOpen: true, student: studentObj })
      setFormFio(studentObj.full_name || studentObj.name || '')
      setFormPhone(studentObj.phone || '')
      setFormEmail(studentObj.email || '')
      // DOB format conversion if needed
      setFormDob(studentObj.dob || '')
      setFormAddress(studentObj.address || '')
      setFormPassword('') // Keep password blank when editing
      setFormGroups(Array.isArray(studentObj.groups) ? studentObj.groups.join(', ') : studentObj.groups || '')
    } else {
      setDrawer({ isOpen: true, student: null })
      setFormFio('')
      setFormPhone('')
      setFormEmail('')
      setFormDob('')
      setFormAddress('')
      setFormPassword('')
      setFormGroups('')
    }
  }

  const closeDrawer = () => {
    setDrawer({ isOpen: false, student: null })
  }

  const handleSaveStudent = (e) => {
    e.preventDefault()
    if (!formFio || !formPhone) {
      addToast('error', "Ism va telefon raqam maydonlari majburiy!")
      return
    }

    const groupsArray = formGroups
      .split(',')
      .map((g) => g.trim())
      .filter((g) => g.length > 0)

    const savedData = {
      id: drawer.student?.id,
      full_name: formFio,
      phone: formPhone.startsWith('+') ? formPhone : `+998${formPhone.replace(/\D/g, '')}`,
      email: formEmail,
      dob: formDob || '12.12.2010',
      address: formAddress || 'Toshkent',
      created_at: drawer.student?.created_at || new Date().toISOString(),
      groups: groupsArray,
    }

    if (savedData.id !== undefined) {
      // Edit student
      setStudents((prev) => prev.map((s) => (s.id === savedData.id ? savedData : s)))
      addToast('success', `${savedData.full_name} ma'lumotlari muvaffaqiyatli saqlandi!`)
    } else {
      // Add student
      const newStudent = {
        ...savedData,
        id: Date.now(),
      }
      setStudents((prev) => [newStudent, ...prev])
      addToast('success', `Yangi talaba ${savedData.full_name} muvaffaqiyatli qo'shildi!`)
    }

    closeDrawer()
  }

  // ── Delete triggers ────────────────────────────────────────────────────────
  const handleDeleteConfirm = () => {
    const targetId = deleteModal.student?.id
    const targetName = deleteModal.student?.full_name || deleteModal.student?.name
    if (targetId) {
      setStudents((prev) => prev.filter((s) => s.id !== targetId))
      setCheckedIds((prev) => prev.filter((id) => id !== targetId))
      addToast('success', `${targetName} platformadan muvaffaqiyatli o'chirildi!`)
    }
    setDeleteModal({ isOpen: false, student: null })
  }

  // ── Columns sorting routine ────────────────────────────────────────────────
  const requestSort = (key) => {
    let direction = 'ascending'
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }
    setSortConfig({ key, direction })
  }

  const sortedStudents = useMemo(() => {
    let sortableItems = [...students]
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a[sortConfig.key]
        let bValue = b[sortConfig.key]

        if (typeof aValue === 'string') {
          return sortConfig.direction === 'ascending'
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue)
        }

        return sortConfig.direction === 'ascending'
          ? (aValue || 0) - (bValue || 0)
          : (bValue || 0) - (aValue || 0)
      })
    }
    return sortableItems
  }, [students, sortConfig])

  // ── Search & Filter parameters matching ─────────────────────────────────────
  const filteredStudents = useMemo(() => {
    return sortedStudents.filter((s) => {
      const nameMatch = s.full_name.toLowerCase().includes(search.toLowerCase())
      const phoneMatch = s.phone.replace(/[^0-9]/g, '').includes(search.replace(/[^0-9]/g, ''))
      const matchSearch = nameMatch || phoneMatch

      const matchGroup = selectedGroup
        ? s.groups && s.groups.some((g) => g.toLowerCase() === selectedGroup.toLowerCase())
        : true

      const matchDate = selectedDate
        ? s.created_at && s.created_at.startsWith(selectedDate)
        : true

      return matchSearch && matchGroup && matchDate
    })
  }, [sortedStudents, search, selectedGroup, selectedDate])

  // Extract unique groups list
  const uniqueGroups = useMemo(() => {
    const all = []
    students.forEach((s) => {
      if (s.groups) {
        s.groups.forEach((g) => {
          if (!all.includes(g)) all.push(g)
        })
      }
    })
    return all
  }, [students])

  // ── Pagination calculations ────────────────────────────────────────────────
  const totalPages = Math.ceil(filteredStudents.length / rowsPerPage)
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage
    return filteredStudents.slice(startIndex, startIndex + rowsPerPage)
  }, [filteredStudents, currentPage, rowsPerPage])

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages)
    }
  }, [filteredStudents.length, totalPages, currentPage])

  // ── Checkboxes Selection Handlers ──────────────────────────────────────────
  const handleCheckAll = (e) => {
    if (e.target.checked) {
      setCheckedIds(paginatedStudents.map((s) => s.id))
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

  return (
    <div className={styles.page}>
      {/* ── Page Header Area ── */}
      <header className={styles.headerRow}>
        <div className={styles.titleArea}>
          <h1 className={styles.title}>Talabalar</h1>
          <p className={styles.subtitle}>
            Ushbu sahifada siz Talabalar ro'yxatini va ularning ma'lumotlarini topasiz. Har bir Talaba ismi, fanlari va aloqa ma'lumotlari keltirilgan.
          </p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn} title="Taqvim" aria-label="Taqvim">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </button>
          
          {/* Dropdown Qo'shish */}
          <div className={styles.dropdownWrap}>
            <button className={styles.primaryAddDropdown} onClick={() => openDrawer(null)} aria-label="Yangi qo'shish">
              <span>+ Qo'shish</span>
              <IconChevronDown size={12} />
            </button>
          </div>

          <button
            className={styles.primaryBtn}
            onClick={() => openDrawer(null)}
            aria-label="Talaba qo'shish"
          >
            <span>+ Talaba qo'shish</span>
          </button>
        </div>
      </header>

      {/* ── Table Action Filter Bar ── */}
      <div className={styles.actionBar}>
        <div className={styles.actionLeft}>
          <div className={styles.searchBoxWrap}>
            <span className={styles.searchBoxIcon} aria-hidden="true">
              <IconSearch size={14} />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className={styles.searchBoxInput}
              aria-label="Talaba nomi yoki telefon raqami bo'yicha qidirish"
            />
          </div>
        </div>

        <div className={styles.actionRight}>
          <button
            className={`${styles.secondaryBtn} ${showFilters ? styles.btnActive : ''}`}
            onClick={() => setShowFilters((f) => !f)}
            aria-label="Filtrlarni sozlash"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            <span>Filters</span>
          </button>

          <button className={styles.secondaryBtn} title="Arxivlanganlar" aria-label="Arxiv">
            <span>Arxiv</span>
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

      {/* ── Main Student Table Card ── */}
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
      ) : filteredStudents.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3 className={styles.emptyTitle}>Talabalar topilmadi</h3>
          <p className={styles.emptyText}>Qidiruv so'rovi yoki filtrlar bo'yicha hech qanday talaba ma'lumoti topilmadi.</p>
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
                        paginatedStudents.length > 0 &&
                        paginatedStudents.every((s) => checkedIds.includes(s.id))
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
                        {sortConfig.direction === 'ascending' ? ' ↓' : ' ↑'}
                      </span>
                    )}
                  </th>
                  <th className={styles.th}>Guruh</th>
                  <th className={styles.th}>Telefon raqamlari</th>
                  <th className={styles.th}>Email</th>
                  <th className={styles.th}>Tug'ilgan sanasi</th>
                  <th className={styles.th}>Manzil</th>
                  <th className={styles.th}>Yaratilgan sana</th>
                  <th className={styles.th} style={{ textAlign: 'center' }}>
                    Amallar
                  </th>
                </tr>
              </thead>
              <tbody className={styles.tbody}>
                {paginatedStudents.map((s) => {
                  const isChecked = checkedIds.includes(s.id)
                  const groupsList = Array.isArray(s.groups) ? s.groups : [s.groups].filter(Boolean)

                  return (
                    <tr
                      key={s.id}
                      className={`${styles.tr} ${isChecked ? styles.trSelected : ''}`}
                    >
                      <td className={styles.tdCheckbox}>
                        <input
                          type="checkbox"
                          className={styles.customCheckbox}
                          checked={isChecked}
                          onChange={() => handleCheckRow(s.id)}
                          aria-label={`${s.full_name}ni tanlash`}
                        />
                      </td>

                      {/* Name with initials Avatar */}
                      <td className={styles.td}>
                        <div className={styles.nameCell}>
                          <div className={styles.avatar}>
                            {s.full_name?.[0] || 'T'}
                          </div>
                          <span className={styles.fullName}>{s.full_name}</span>
                        </div>
                      </td>

                      {/* Group tags */}
                      <td className={styles.td}>
                        <div className={styles.groupsCell}>
                          {groupsList.map((g, i) => (
                            <span key={i} className={styles.groupTag}>
                              {g}
                            </span>
                          ))}
                          {groupsList.length === 0 && (
                            <span className={styles.emptyTagText}>Guruhsiz</span>
                          )}
                        </div>
                      </td>

                      {/* Phone */}
                      <td className={styles.td}>
                        <span className={styles.phoneVal}>{s.phone}</span>
                      </td>

                      {/* Email */}
                      <td className={styles.td}>
                        <span className={styles.emailVal}>{s.email || '—'}</span>
                      </td>

                      {/* DOB */}
                      <td className={styles.td}>
                        <span className={styles.dateVal}>{s.dob || '12.12.2010'}</span>
                      </td>

                      {/* Address */}
                      <td className={styles.td}>
                        <span className={styles.dateVal}>{s.address || '—'}</span>
                      </td>

                      {/* Creation Date */}
                      <td className={styles.td}>
                        <span className={styles.dateVal}>
                          {s.created_at
                            ? new Date(s.created_at).toLocaleDateString('uz-UZ', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                              })
                            : '12.05.2026'}
                        </span>
                      </td>

                      {/* Row actions */}
                      <td className={styles.td}>
                        <div className={styles.actionsCell}>
                          <button
                            className={styles.actionBtn}
                            onClick={() => setViewModal({ isOpen: true, student: s })}
                            title="Batafsil ma'lumot"
                            aria-label="Ko'rish"
                          >
                            <IconEye size={15} />
                          </button>
                          
                          <button
                            className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                            onClick={() => setDeleteModal({ isOpen: true, student: s })}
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
                            onClick={() => openDrawer(s)}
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

          {/* ── Table Footer ── */}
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
                Jami {filteredStudents.length} tadan {(currentPage - 1) * rowsPerPage + 1}-
                {Math.min(currentPage * rowsPerPage, filteredStudents.length)} ko'rsatilmoqda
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

      {/* ── SLIDE-OUT DRAWER PANEL (Add/Edit Student Form) ── */}
      {drawer.isOpen && (
        <div className={styles.drawerBackdrop} onClick={closeDrawer}>
          <div className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <div className={styles.drawerHeaderTitleWrap}>
                <h2 className={styles.drawerTitle}>
                  {drawer.student ? 'Talabani tahrirlash' : 'Talaba qo\'shish'}
                </h2>
                <p className={styles.drawerSubtitle}>
                  Bu yerda siz {drawer.student ? 'talaba ma\'lumotlarini o\'zgartirishingiz' : 'yangi Talaba qo\'shishingiz'} mumkin.
                </p>
              </div>
              <button className={styles.drawerCloseBtn} onClick={closeDrawer} aria-label="Drawer yopish">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className={styles.drawerForm}>
              <div className={styles.drawerFormScrollable}>
                {/* Phone Number */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Telefon raqam <span className={styles.required}>*</span></label>
                  <div className={styles.phoneFieldWrap}>
                    <span className={styles.phonePrefix}>+998</span>
                    <input
                      type="tel"
                      value={formPhone.replace('+998', '').trim()}
                      onChange={(e) => setFormPhone(`+998${e.target.value.replace(/\D/g, '')}`)}
                      placeholder="97 654 12 23"
                      required
                      className={styles.phoneInput}
                    />
                  </div>
                </div>

                {/* Email / Mail */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Mail</label>
                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="Elektron pochtani kiriting"
                    className={styles.drawerInput}
                  />
                </div>

                {/* Talaba FIO */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Talaba FIO <span className={styles.required}>*</span></label>
                  <input
                    type="text"
                    value={formFio}
                    onChange={(e) => setFormFio(e.target.value)}
                    placeholder="Ma'lumotni kiriting"
                    required
                    className={styles.drawerInput}
                  />
                </div>

                {/* DOB */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Tug'ilgan sanasi</label>
                  <input
                    type="text"
                    value={formDob}
                    onChange={(e) => setFormDob(e.target.value)}
                    placeholder="dd/mm/yyyy"
                    className={styles.drawerInput}
                  />
                </div>

                {/* Address */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Manzil</label>
                  <input
                    type="text"
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    placeholder="Manzilni kiriting"
                    className={styles.drawerInput}
                  />
                </div>

                {/* Password / Parol */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Parol</label>
                  <input
                    type="password"
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    placeholder="Parolni kiriting"
                    className={styles.drawerInput}
                  />
                </div>

                {/* Groups / Guruh */}
                <div className={styles.drawerField}>
                  <label className={styles.drawerLabel}>Guruh (Vergül bilan ajrating)</label>
                  <input
                    type="text"
                    value={formGroups}
                    onChange={(e) => setFormGroups(e.target.value)}
                    placeholder="N26, n105"
                    className={styles.drawerInput}
                  />
                  <button type="button" className={styles.addGroupLink} onClick={() => addToast('success', "Guruh qo'shish filtri faollashtirildi.")}>
                    + Guruh qo'shish
                  </button>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className={styles.drawerFooter}>
                <button type="button" className={styles.drawerCancelBtn} onClick={closeDrawer}>
                  Bekor qilish
                </button>
                <button type="submit" className={styles.drawerSaveBtn}>
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODALS CONTAINER ── */}
      {viewModal.isOpen && (
        <ViewStudentModal
          student={viewModal.student}
          onClose={() => setViewModal({ isOpen: false, student: null })}
        />
      )}

      {deleteModal.isOpen && (
        <DeleteStudentModal
          student={deleteModal.student}
          onClose={() => setDeleteModal({ isOpen: false, student: null })}
          onConfirm={handleDeleteConfirm}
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
