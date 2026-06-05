import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_REASONS = [
  { id: 1, text: 'Sog\'lig\'i yomonligi (Kasal bo\'lganlik)', count: 48, status: 'ACTIVE' },
  { id: 2, text: 'Oilaviy sabablar (Sayohat yoki bayramlar)', count: 32, status: 'ACTIVE' },
  { id: 3, text: 'Texnik muammolar (Internet yo\'qligi, tok o\'chganligi)', count: 18, status: 'ACTIVE' },
  { id: 4, text: 'O\'quv yuklamasi (Boshqa joyda imtihon topshirishi)', count: 12, status: 'ACTIVE' },
  { id: 5, text: 'Ob-havo noqulayliklari (Qalin qor, yomg\'ir yoqqanligi)', count: 4, status: 'INACTIVE' },
]

export default function ReasonsPage() {
  const [reasons, setReasons] = useState(INITIAL_REASONS)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newReasonText, setNewReasonText] = useState('')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAddReason = (e) => {
    e.preventDefault()
    if (!newReasonText.trim()) return
    const newReason = {
      id: Date.now(),
      text: newReasonText,
      count: 0,
      status: 'ACTIVE',
    }
    setReasons((prev) => [newReason, ...prev])
    addToast('success', `Yangi "${newReasonText}" sabab turi ro'yxatga kiritildi!`)
    setIsModalOpen(false)
    setNewReasonText('')
  }

  const toggleStatus = (id, text) => {
    setReasons((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextStatus = r.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
          addToast('warning', `Sabab faollik holati o'zgartirildi.`)
          return { ...r, status: nextStatus }
        }
        return r
      })
    )
  }

  const filtered = reasons.filter((r) =>
    r.text.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="Sabablar" subtitle="O'quvchilar darsda qatnasha olmasligining standart sabab parametrlari ro'yxati">
      <div className={styles.container}>
        
        {/* Metric stats */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami sabab turlari</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{reasons.length} xil</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Aktiv sabab turlari</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--primary)' }}>
                {reasons.filter(r => r.status === 'ACTIVE').length} ta
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami dars qoldirishlar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--red)' }}>
                {reasons.reduce((acc, r) => acc + r.count, 0)} marta
              </span>
            </div>
          </div>
        </header>

        {/* Action bar */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Sabab matnini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi Sabab
          </button>
        </section>

        {/* Table data */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}>ID</th>
                <th>Absensiya (Dars qoldirish) sababi tavsifi</th>
                <th>Sodir bo'lish soni</th>
                <th>Holati</th>
                <th style={{ width: '120px' }}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, index) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 'bold' }}>#{index + 1}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)' }}>{r.text}</td>
                  <td>
                    <span className={`${styles.tag} ${r.count > 30 ? styles.tagDesign : r.count > 10 ? styles.tagLang : styles.tagDev}`}>
                      {r.count} marta qo'llangan
                    </span>
                  </td>
                  <td>
                    <button
                      className={`${styles.statusToggle} ${r.status === 'ACTIVE' ? styles.activeBadge : styles.inactiveBadge}`}
                      onClick={() => toggleStatus(r.id, r.text)}
                    >
                      {r.status}
                    </button>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} onClick={() => addToast('success', 'Statistika batafsil yuklandi')}>Analiz</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className={styles.noData}>Qidiruv bo'yicha hech qanday sabab turi topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi sabab turi kiritish</h3>
              <form onSubmit={handleAddReason} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Qoldirish sababi izohi (O'zbek tilida)</label>
                  <textarea
                    required
                    value={newReasonText}
                    onChange={(e) => setNewReasonText(e.target.value)}
                    placeholder="Masalan: Boshqa to'garak mashg'ulotlari to'g'ri kelib qolganligi sababli"
                    className={styles.textarea}
                  />
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>
                    Bekor qilish
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    Kiritish
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Toasts */}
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
