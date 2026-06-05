import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_COURSES = [
  { id: 1, name: 'Figma Design', category: 'Design', duration: '3 oy', price: '700,000 UZS', status: 'ACTIVE' },
  { id: 2, name: 'Frontend React.js', category: 'Dasturlash', duration: '6 oy', price: '1,200,000 UZS', status: 'ACTIVE' },
  { id: 3, name: 'Backend Node.js', category: 'Dasturlash', duration: '6 oy', price: '1,200,000 UZS', status: 'ACTIVE' },
  { id: 4, name: 'Python Core', category: 'Dasturlash', duration: '4 oy', price: '900,000 UZS', status: 'ACTIVE' },
  { id: 5, name: 'IELTS Intensive', category: 'Tillar', duration: '3 oy', price: '800,000 UZS', status: 'INACTIVE' },
]

export default function CoursesPage() {
  const [courses, setCourses] = useState(INITIAL_COURSES)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newCourseName, setNewCourseName] = useState('')
  const [newCourseCat, setNewCourseCat] = useState('Dasturlash')
  const [newCourseDur, setNewCourseDur] = useState('3 oy')
  const [newCoursePrice, setNewCoursePrice] = useState('900,000 UZS')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAddCourse = (e) => {
    e.preventDefault()
    if (!newCourseName.trim()) return
    const newCourse = {
      id: Date.now(),
      name: newCourseName,
      category: newCourseCat,
      duration: newCourseDur,
      price: newCoursePrice,
      status: 'ACTIVE',
    }
    setCourses((prev) => [newCourse, ...prev])
    addToast('success', `"${newCourseName}" o'quv kursi muvaffaqiyatli qo'shildi!`)
    setIsModalOpen(false)
    setNewCourseName('')
  }

  const toggleStatus = (id, name) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextStatus = c.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
          addToast('warning', `"${name}" kursi holati o'zgartirildi.`)
          return { ...c, status: nextStatus }
        }
        return c
      })
    )
  }

  const filtered = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="Kurslar" subtitle="EduCoin o'quv markazidagi barcha darslik va kurslar boshqaruvi">
      <div className={styles.container}>
        
        {/* Metric widgets */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami kurslar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{courses.length} ta</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Aktiv kurslar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--success)' }}>
                {courses.filter(c => c.status === 'ACTIVE').length} ta
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Yo'nalishlar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>3 xil</span>
            </div>
          </div>
        </header>

        {/* Action controls */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Kurs nomini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi Kurs
          </button>
        </section>

        {/* Data Table */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}>ID</th>
                <th>Kurs nomi</th>
                <th>Yo'nalish</th>
                <th>Muddati</th>
                <th>Narxi (Oylik)</th>
                <th>Holati</th>
                <th style={{ width: '120px' }}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, index) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 'bold' }}>#{index + 1}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)' }}>{c.name}</td>
                  <td>
                    <span className={`${styles.tag} ${c.category === 'Design' ? styles.tagDesign : c.category === 'Tillar' ? styles.tagLang : styles.tagDev}`}>
                      {c.category}
                    </span>
                  </td>
                  <td>{c.duration}</td>
                  <td style={{ fontWeight: '600' }}>{c.price}</td>
                  <td>
                    <button
                      className={`${styles.statusToggle} ${c.status === 'ACTIVE' ? styles.activeBadge : styles.inactiveBadge}`}
                      onClick={() => toggleStatus(c.id, c.name)}
                    >
                      {c.status}
                    </button>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} onClick={() => addToast('success', `${c.name} ma'lumotlari yuklandi`)}>Tahrirlash</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className={styles.noData}>Qidiruv bo'yicha hech qanday kurs topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Dynamic Modal popup */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi kurs qo'shish</h3>
              <form onSubmit={handleAddCourse} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Kurs nomi</label>
                  <input
                    type="text"
                    required
                    value={newCourseName}
                    onChange={(e) => setNewCourseName(e.target.value)}
                    placeholder="Masalan: Flutter Mobile Development"
                    className={styles.input}
                  />
                </div>
                <div className={styles.gridFields}>
                  <div className={styles.field}>
                    <label className={styles.label}>Yo'nalish</label>
                    <select
                      value={newCourseCat}
                      onChange={(e) => setNewCourseCat(e.target.value)}
                      className={styles.select}
                    >
                      <option value="Dasturlash">Dasturlash</option>
                      <option value="Design">Design</option>
                      <option value="Tillar">Tillar</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Kurs muddati</label>
                    <input
                      type="text"
                      required
                      value={newCourseDur}
                      onChange={(e) => setNewCourseDur(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Oylik to'lov narxi</label>
                  <input
                    type="text"
                    required
                    value={newCoursePrice}
                    onChange={(e) => setNewCoursePrice(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>
                    Bekor qilish
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    Qo'shish
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Corner alerts */}
        <div className={styles.toastFloat}>
          {toasts.map((t) => (
            <ToastNotification
              key={t.id}
              type={t.type}
              message={t.message}
              onClose={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))}
            />
          ))}
        </div>

      </div>
    </ManagementPage>
  )
}
