import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_BRANCHES = [
  { id: 1, name: 'Chilonzor Bosh Filiali', address: 'Toshkent sh., Chilonzor 9-daha', mentorsCount: 24, studentsCount: 480, status: 'ACTIVE' },
  { id: 2, name: 'Yunusobod Filiali', address: 'Toshkent sh., Yunusobod 4-daha', mentorsCount: 16, studentsCount: 320, status: 'ACTIVE' },
  { id: 3, name: 'Sergeli Filiali', address: 'Toshkent sh., Sergeli-8, 12-uy', mentorsCount: 12, studentsCount: 180, status: 'ACTIVE' },
  { id: 4, name: 'Farg\'ona Filiali', address: 'Farg\'ona sh., Sayilgoh ko\'chasi 15', mentorsCount: 8, studentsCount: 120, status: 'INACTIVE' },
]

export default function BranchesPage() {
  const [branches, setBranches] = useState(INITIAL_BRANCHES)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newAddr, setNewAddr] = useState('')
  const [newMentors, setNewMentors] = useState(5)
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAddBranch = (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    const newBranch = {
      id: Date.now(),
      name: newName,
      address: newAddr,
      mentorsCount: Number(newMentors),
      studentsCount: 0,
      status: 'ACTIVE',
    }
    setBranches((prev) => [newBranch, ...prev])
    addToast('success', `"${newName}" filiali muvaffaqiyatli tashkil etildi!`)
    setIsModalOpen(false)
    setNewName('')
    setNewAddr('')
  }

  const toggleStatus = (id, name) => {
    setBranches((prev) =>
      prev.map((b) => {
        if (b.id === id) {
          const nextStatus = b.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
          addToast('warning', `"${name}" filiali faollik holati o'zgartirildi.`)
          return { ...b, status: nextStatus }
        }
        return b
      })
    )
  }

  const filtered = branches.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.address.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="Filial" subtitle="EduCoin o'quv markazining barcha hududiy filiallari boshqaruvi">
      <div className={styles.container}>
        
        {/* Metric stats */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami filiallar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{branches.length} ta</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami mentorlar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--indigo)' }}>
                {branches.reduce((acc, b) => acc + b.mentorsCount, 0)} ta
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami o'quvchilar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--success)' }}>
                {branches.reduce((acc, b) => acc + b.studentsCount, 0)} ta
              </span>
            </div>
          </div>
        </header>

        {/* Action bar */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Filial nomini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi Filial
          </button>
        </section>

        {/* Table data */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}>ID</th>
                <th>Filial nomi</th>
                <th>Manzil</th>
                <th>Mentorlar</th>
                <th>Talabalar sig'imi</th>
                <th>Holati</th>
                <th style={{ width: '120px' }}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, index) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 'bold' }}>#{index + 1}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)' }}>{b.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{b.address}</td>
                  <td style={{ fontWeight: '600' }}>{b.mentorsCount} nafar</td>
                  <td style={{ fontWeight: '600' }}>{b.studentsCount} ta o'quvchi</td>
                  <td>
                    <button
                      className={`${styles.statusToggle} ${b.status === 'ACTIVE' ? styles.activeBadge : styles.inactiveBadge}`}
                      onClick={() => toggleStatus(b.id, b.name)}
                    >
                      {b.status}
                    </button>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} onClick={() => addToast('success', `${b.name} hisoboti yuklandi`)}>Tahrirlash</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className={styles.noData}>Qidiruv bo'yicha hech qanday filial topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi filial tashkil etish</h3>
              <form onSubmit={handleAddBranch} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Filial nomi</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Masalan: Samarqand Filiali"
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Joylashgan manzili</label>
                  <input
                    type="text"
                    required
                    value={newAddr}
                    onChange={(e) => setNewAddr(e.target.value)}
                    placeholder="Masalan: Samarqand sh., Registon ko'chasi 32"
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Dastlabki mentorlar soni</label>
                  <input
                    type="number"
                    required
                    value={newMentors}
                    onChange={(e) => setNewMentors(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>
                    Bekor qilish
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    Filialni yaratish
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
