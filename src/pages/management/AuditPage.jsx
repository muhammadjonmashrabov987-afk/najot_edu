import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_LOGS = [
  { id: 1, time: '02.06.2026 03:52', actor: 'Mohirbek', type: 'ATTENDANCE', desc: 'May 21 darsi bo\'yicha Ali Valiyevni "Keldi" deb belgiladi.', ip: '192.168.1.42' },
  { id: 2, time: '02.06.2026 03:20', actor: 'Sardorbek Karimov', type: 'BRANCH', desc: 'Sergeli filialiga yangi dars rejalarini biriktirdi.', ip: '192.168.1.1' },
  { id: 3, time: '01.06.2026 22:45', actor: 'Umida Nazarova', type: 'STUDENT', desc: 'Yangi talaba "Salim Qodirov" ma\'lumotlarini kiritdi.', ip: '192.168.1.15' },
  { id: 4, time: '01.06.2026 19:12', actor: 'System Admin', type: 'COIN', desc: '"Uy vazifasini o\'z vaqtida topshirish" qoidasini 15 coin qilib o\'zgartirdi.', ip: '127.0.0.1' },
  { id: 5, time: '01.06.2026 14:02', actor: 'Mohirbek', type: 'LESSON', desc: 'Bootcamp Full Stack N26 guruhida "Node.js Basics" darsini o\'tdi.', ip: '192.168.1.42' },
]

export default function AuditPage() {
  const [logs, setLogs] = useState(INITIAL_LOGS)
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('ALL')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleClearLogs = () => {
    setLogs([])
    addToast('warning', 'Tizimli audit loglari tozalab yuborildi!')
  }

  const filtered = logs.filter((l) => {
    const matchesSearch =
      l.actor.toLowerCase().includes(search.toLowerCase()) ||
      l.desc.toLowerCase().includes(search.toLowerCase())
    
    if (filterType === 'ALL') return matchesSearch
    return matchesSearch && l.type === filterType
  })

  return (
    <ManagementPage title="Tekshiruv" subtitle="EduCoin tizimidagi xavfsizlik va o'zgarishlar tarixi audit loglari (Verification)">
      <div className={styles.container}>
        
        {/* Metric stats */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami tekshiruvlar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{logs.length} ta operatsiya</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Eng faol foydalanuvchi</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--primary)' }}>Mohirbek</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Oxirgi tekshiruv IP</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>192.168.1.42</span>
            </div>
          </div>
        </header>

        {/* Action bar */}
        <section className={styles.actionBar}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', flexGrow: 1 }}>
            <div className={styles.searchBox}>
              <input
                type="search"
                placeholder="Foydalanuvchi yoki amalni qidirish..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={styles.select}
              style={{ width: '160px' }}
            >
              <option value="ALL">Barcha amallar</option>
              <option value="ATTENDANCE">Davomat (Attendance)</option>
              <option value="STUDENT">Talabalar</option>
              <option value="COIN">Coin qoidalari</option>
              <option value="BRANCH">Filiallar</option>
              <option value="LESSON">Darsliklar</option>
            </select>
          </div>

          <button className={styles.primaryBtn} style={{ background: 'var(--red)', borderColor: 'var(--red)' }} onClick={handleClearLogs}>
            Loglarni tozalash
          </button>
        </section>

        {/* Table data */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '120px' }}>Sana & Vaqt</th>
                <th>Amalni bajargan xodim</th>
                <th>Tur (Type)</th>
                <th>Operatsiya tavsifi</th>
                <th>IP Manzili</th>
                <th style={{ width: '100px' }}>Xavfsizlik</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>{log.time}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)' }}>{log.actor}</td>
                  <td>
                    <span className={`${styles.tag} ${log.type === 'ATTENDANCE' ? styles.tagLang : log.type === 'STUDENT' ? styles.tagDev : styles.tagDesign}`}>
                      {log.type}
                    </span>
                  </td>
                  <td style={{ fontWeight: '500' }}>{log.desc}</td>
                  <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{log.ip}</td>
                  <td>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--success)' }}>
                      ✓ Xavfsiz
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className={styles.noData}>Qidiruv bo'yicha hech qanday audit tekshiruvi topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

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
