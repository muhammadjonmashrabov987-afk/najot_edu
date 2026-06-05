import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_ROLES = [
  { id: 1, name: 'Tizim Admini', level: 'To\'liq ruxsat', permissions: ['view_all', 'edit_all', 'delete_all', 'manage_billing'], status: 'ACTIVE' },
  { id: 2, name: 'Bosh Mentor', level: 'Dars va Davomat', permissions: ['view_all', 'edit_classes', 'edit_attendance'], status: 'ACTIVE' },
  { id: 3, name: 'Administrator', level: 'Talabalar va guruhlar', permissions: ['view_all', 'edit_students', 'edit_classes'], status: 'ACTIVE' },
  { id: 4, name: 'Hisobchi', level: 'Moliya bo\'limi', permissions: ['view_all', 'edit_finance', 'manage_billing'], status: 'ACTIVE' },
  { id: 5, name: 'HR Menejer', level: 'Xodimlar boshqaruvi', permissions: ['view_all', 'edit_employees'], status: 'ACTIVE' },
]

const ALL_PERMISSIONS = [
  { key: 'view_all', label: 'Tizimni ko\'rish' },
  { key: 'edit_students', label: 'Talabani tahrirlash' },
  { key: 'edit_classes', label: 'Guruhlarni tahrirlash' },
  { key: 'edit_attendance', label: 'Davomat kiritish' },
  { key: 'edit_employees', label: 'Xodimlarni boshqarish' },
  { key: 'edit_finance', label: 'Moliyani ko\'rish/tahrirlash' },
  { key: 'delete_all', label: 'O\'chirish huquqi (Delete)' },
]

export default function RolesPage() {
  const [roles, setRoles] = useState(INITIAL_ROLES)
  const [search, setSearch] = useState('')
  const [selectedRole, setSelectedRole] = useState(INITIAL_ROLES[0])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newRoleName, setNewRoleName] = useState('')
  const [newRoleLevel, setNewRoleLevel] = useState('Standart huquqlar')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAddRole = (e) => {
    e.preventDefault()
    if (!newRoleName.trim()) return
    const newRole = {
      id: Date.now(),
      name: newRoleName,
      level: newRoleLevel,
      permissions: ['view_all'],
      status: 'ACTIVE',
    }
    setRoles((prev) => [...prev, newRole])
    addToast('success', `"${newRoleName}" roli muvaffaqiyatli yaratildi!`)
    setIsModalOpen(false)
    setNewRoleName('')
  }

  const handlePermissionToggle = (roleId, permissionKey) => {
    setRoles((prev) =>
      prev.map((r) => {
        if (r.id === roleId) {
          const hasPerm = r.permissions.includes(permissionKey)
          const nextPerms = hasPerm
            ? r.permissions.filter((p) => p !== permissionKey)
            : [...r.permissions, permissionKey]
          
          addToast('success', `Ruxsatlar muvaffaqiyatli saqlandi.`)
          
          const updated = { ...r, permissions: nextPerms }
          if (selectedRole.id === roleId) {
            setSelectedRole(updated)
          }
          return updated
        }
        return r
      })
    )
  }

  const filtered = roles.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.level.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="Rollar" subtitle="Tizimdagi lavozim rollari ruxsatnomalarini (permissions) boshqarish paneli">
      <div className={styles.container}>
        
        {/* Metric widgets */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami rollar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{roles.length} ta</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami ruxsatnomalar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--indigo)' }}>
                {ALL_PERMISSIONS.length} xil
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Faol darajalar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--success)' }}>
                {roles.filter(r => r.status === 'ACTIVE').length} ta
              </span>
            </div>
          </div>
        </header>

        {/* Action bar */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Rol nomini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi Rol
          </button>
        </section>

        {/* Dynamic Split Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '20px' }}>
          
          {/* Roles Table */}
          <div className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>ID</th>
                  <th>Rol nomi</th>
                  <th>Ruxsat darajasi</th>
                  <th>Ruxsatlar</th>
                  <th>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, index) => (
                  <tr
                    key={r.id}
                    style={{
                      cursor: 'pointer',
                      background: selectedRole.id === r.id ? 'var(--primary-light)' : 'transparent',
                    }}
                    onClick={() => setSelectedRole(r)}
                  >
                    <td style={{ fontWeight: 'bold' }}>#{index + 1}</td>
                    <td style={{ fontWeight: '700', color: 'var(--text)' }}>{r.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{r.level}</td>
                    <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                      {r.permissions.length} ta aktiv
                    </td>
                    <td>
                      <button className={styles.actionBtn} onClick={(e) => { e.stopPropagation(); setSelectedRole(r); addToast('success', `${r.name} tanlandi`) }}>
                        Sozlash
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Permissions Matrix Detail Drawer/Card */}
          <div className={styles.coinAdjustWrap}>
            <h3 className={styles.modalTitle} style={{ margin: 0 }}>
              "{selectedRole.name}" roli huquqlari
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '-8px' }}>
              Quyidagi ro'yxat orqali ushbu lavozimning tizim ruxsatnomalarini tahrirlang.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              {ALL_PERMISSIONS.map((perm) => {
                const isActive = selectedRole.permissions.includes(perm.key)
                return (
                  <div key={perm.key} className={styles.coinRuleRow} style={{ padding: '10px 14px' }}>
                    <div className={styles.coinRuleLabelWrap}>
                      <span className={styles.coinRuleTitle}>{perm.label}</span>
                      <span className={styles.coinRuleDesc}>Kalit so'z: {perm.key}</span>
                    </div>
                    <button
                      className={`${styles.statusToggle} ${isActive ? styles.activeBadge : styles.inactiveBadge}`}
                      onClick={() => handlePermissionToggle(selectedRole.id, perm.key)}
                    >
                      {isActive ? 'RUKSAT' : 'BLOK'}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi lavozim roli yaratish</h3>
              <form onSubmit={handleAddRole} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Rol nomi</label>
                  <input
                    type="text"
                    required
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    placeholder="Masalan: Kontent Menejer"
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Tavsifi / Darajasi</label>
                  <input
                    type="text"
                    required
                    value={newRoleLevel}
                    onChange={(e) => setNewRoleLevel(e.target.value)}
                    placeholder="Masalan: Sayt xabarlari tahriri"
                    className={styles.input}
                  />
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>
                    Bekor qilish
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    Rolni yaratish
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
