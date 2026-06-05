import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_EMPLOYEES = [
  { id: 1, name: 'Sardorbek Karimov', role: 'Filial mudiri', phone: '+998 90 123 45 67', salary: '8,000,000 UZS', status: 'ACTIVE' },
  { id: 2, name: 'Umida Nazarova', role: 'Bosh administrator', phone: '+998 93 456 78 90', salary: '5,000,000 UZS', status: 'ACTIVE' },
  { id: 3, name: 'Jahongir Rahmatov', role: 'Mentor', phone: '+998 97 789 01 23', salary: '12,000,000 UZS', status: 'ACTIVE' },
  { id: 4, name: 'Dilnoza Aliyeva', role: 'HR Menejer', phone: '+998 99 234 56 78', salary: '4,500,000 UZS', status: 'ACTIVE' },
  { id: 5, name: 'Rustam Salimov', role: 'Hisobchi (Accountant)', phone: '+998 90 987 65 43', salary: '6,000,000 UZS', status: 'INACTIVE' },
]

export default function EmployeesPage() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newRole, setNewRole] = useState('Mentor')
  const [newPhone, setNewPhone] = useState('+998 ')
  const [newSalary, setNewSalary] = useState('6,000,000 UZS')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAddEmployee = (e) => {
    e.preventDefault()
    if (!newName.trim() || !newPhone.trim()) return
    const newEmp = {
      id: Date.now(),
      name: newName,
      role: newRole,
      phone: newPhone,
      salary: newSalary,
      status: 'ACTIVE',
    }
    setEmployees((prev) => [newEmp, ...prev])
    addToast('success', `"${newName}" jamoaga muvaffaqiyatli qo'shildi!`)
    setIsModalOpen(false)
    setNewName('')
    setNewPhone('+998 ')
  }

  const toggleStatus = (id, name) => {
    setEmployees((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const nextStatus = e.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
          addToast('warning', `"${name}" ishchi holati o'zgartirildi.`)
          return { ...e, status: nextStatus }
        }
        return e
      })
    )
  }

  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.role.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="Hodimlar" subtitle="EduCoin o'quv markazidagi barcha xodim va boshqaruvchilar ro'yxati">
      <div className={styles.container}>
        
        {/* Metric stats */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami xodimlar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{employees.length} ta</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Faol jamoa</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--success)' }}>
                {employees.filter(e => e.status === 'ACTIVE').length} nafar
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>O'rtacha maosh</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>7,100,000 UZS</span>
            </div>
          </div>
        </header>

        {/* Action bar */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Xodim ismini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi Xodim
          </button>
        </section>

        {/* Table data */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}>ID</th>
                <th>Ism-familiya</th>
                <th>Lavozimi / Rol</th>
                <th>Telefon raqami</th>
                <th>Oylik maoshi</th>
                <th>Holati</th>
                <th style={{ width: '120px' }}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, index) => (
                <tr key={e.id}>
                  <td style={{ fontWeight: 'bold' }}>#{index + 1}</td>
                  <td style={{ fontWeight: '700', color: 'var(--text)' }}>{e.name}</td>
                  <td>
                    <span className={`${styles.tag} ${e.role === 'Mentor' ? styles.tagDev : e.role === 'HR Menejer' ? styles.tagDesign : styles.tagLang}`}>
                      {e.role}
                    </span>
                  </td>
                  <td>{e.phone}</td>
                  <td style={{ fontWeight: '600' }}>{e.salary}</td>
                  <td>
                    <button
                      className={`${styles.statusToggle} ${e.status === 'ACTIVE' ? styles.activeBadge : styles.inactiveBadge}`}
                      onClick={() => toggleStatus(e.id, e.name)}
                    >
                      {e.status}
                    </button>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} onClick={() => addToast('success', `${e.name} profili ochilmoqda`)}>Profil</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className={styles.noData}>Qidiruv bo'yicha hech qanday xodim topilmadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi xodim qo'shish</h3>
              <form onSubmit={handleAddEmployee} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Ism va Familiya</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Masalan: Jamshid Valiyev"
                    className={styles.input}
                  />
                </div>
                <div className={styles.gridFields}>
                  <div className={styles.field}>
                    <label className={styles.label}>Lavozimi / Rol</label>
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      className={styles.select}
                    >
                      <option value="Mentor">Mentor</option>
                      <option value="Administrator">Administrator</option>
                      <option value="HR Menejer">HR Menejer</option>
                      <option value="Hisobchi (Accountant)">Hisobchi</option>
                      <option value="Kopirayter">Kopirayter</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Oylik maoshi</label>
                    <input
                      type="text"
                      required
                      value={newSalary}
                      onChange={(e) => setNewSalary(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Telefon raqami</label>
                  <input
                    type="text"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+998 XX XXX XX XX"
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
