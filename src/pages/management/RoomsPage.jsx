import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_ROOMS = [
  { id: 1, name: 'F2 Autodesk 18', capacity: 20, computers: 20, board: 'Sensorli monitor', status: 'ACTIVE' },
  { id: 2, name: 'F2 Nvidia 12', capacity: 15, computers: 15, board: 'Markerli doska', status: 'ACTIVE' },
  { id: 3, name: 'F1 Apple 5', capacity: 12, computers: 12, board: 'Markerli doska', status: 'ACTIVE' },
  { id: 4, name: 'IELTS Zone Room', capacity: 25, computers: 0, board: 'Markerli doska', status: 'ACTIVE' },
  { id: 5, name: 'F1 Tech Intel', capacity: 18, computers: 18, board: 'Proyektorlik doska', status: 'INACTIVE' },
]

export default function RoomsPage() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newRoomName, setNewRoomName] = useState('')
  const [newRoomCap, setNewRoomCap] = useState(15)
  const [newRoomPC, setNewRoomPC] = useState(15)
  const [newRoomBoard, setNewRoomBoard] = useState('Markerli doska')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAddRoom = (e) => {
    e.preventDefault()
    if (!newRoomName.trim()) return
    const newRoom = {
      id: Date.now(),
      name: newRoomName,
      capacity: Number(newRoomCap),
      computers: Number(newRoomPC),
      board: newRoomBoard,
      status: 'ACTIVE',
    }
    setRooms((prev) => [newRoom, ...prev])
    addToast('success', `"${newRoomName}" o'quv xonasi muvaffaqiyatli ro'yxatga olindi!`)
    setIsModalOpen(false)
    setNewRoomName('')
  }

  const toggleStatus = (id, name) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextStatus = r.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
          addToast('warning', `"${name}" xonasi holati o'zgartirildi.`)
          return { ...r, status: nextStatus }
        }
        return r
      })
    )
  }

  const filtered = rooms.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.board.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="Xonalar" subtitle="EduCoin platformasidagi barcha dars va amaliyot xonalari boshqaruvi">
      <div className={styles.container}>
        
        {/* Metric stats */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami xonalar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{rooms.length} ta</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Kompyuterlar soni</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--indigo)' }}>
                {rooms.reduce((acc, r) => acc + r.computers, 0)} ta
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami sig'im</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>
                {rooms.reduce((acc, r) => acc + r.capacity, 0)} o'quvchi
              </span>
            </div>
          </div>
        </header>

        {/* Actions bar */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Xona nomini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi Xona
          </button>
        </section>

        {/* Data Table */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}>ID</th>
                <th>Xona nomi</th>
                <th>Maksimal sig'imi</th>
                <th>Kompyuterlar</th>
                <th>Doska turi</th>
                <th>Holati</th>
                <th style={{ width: '120px' }}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, index) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 'bold' }}>#{index + 1}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)' }}>{r.name}</td>
                  <td style={{ fontWeight: '600' }}>{r.capacity} ta talaba</td>
                  <td>
                    <span className={`${styles.tag} ${r.computers > 0 ? styles.tagDev : styles.tagDesign}`}>
                      {r.computers > 0 ? `${r.computers} ta PC` : 'PC mavjud emas'}
                    </span>
                  </td>
                  <td>{r.board}</td>
                  <td>
                    <button
                      className={`${styles.statusToggle} ${r.status === 'ACTIVE' ? styles.activeBadge : styles.inactiveBadge}`}
                      onClick={() => toggleStatus(r.id, r.name)}
                    >
                      {r.status}
                    </button>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} onClick={() => addToast('success', `${r.name} xaritasi yuklandi`)}>Tahrirlash</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className={styles.noData}>Qidiruv bo'yicha hech qanday xona topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi o'quv xonasi qo'shish</h3>
              <form onSubmit={handleAddRoom} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Xona nomi / raqami</label>
                  <input
                    type="text"
                    required
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    placeholder="Masalan: F3 Core 22"
                    className={styles.input}
                  />
                </div>
                <div className={styles.gridFields}>
                  <div className={styles.field}>
                    <label className={styles.label}>Maksimal sig'imi</label>
                    <input
                      type="number"
                      required
                      value={newRoomCap}
                      onChange={(e) => setNewRoomCap(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Kompyuterlar soni</label>
                    <input
                      type="number"
                      required
                      value={newRoomPC}
                      onChange={(e) => setNewRoomPC(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Doska / jihozlash turi</label>
                  <select
                    value={newRoomBoard}
                    onChange={(e) => setNewRoomBoard(e.target.value)}
                    className={styles.select}
                  >
                    <option value="Markerli doska">Markerli doska</option>
                    <option value="Sensorli monitor">Sensorli monitor</option>
                    <option value="Proyektorlik doska">Proyektorlik doska</option>
                    <option value="Faqat yozuv taxtasi">Faqat yozuv taxtasi</option>
                  </select>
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
