import styles from './StudentModals.module.css'

// ── VIEW STUDENT MODAL ───────────────────────────────────────────────────────
export function ViewStudentModal({ student, onClose }) {
  if (!student) return null

  const groupsList = Array.isArray(student.groups)
    ? student.groups
    : student.groups
    ? student.groups.split(',').map((g) => g.trim())
    : []

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={`${styles.modalContent} ${styles.viewModal}`}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Talaba Ma'lumotlari</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Yopish">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Profile Card Header */}
        <div className={styles.profileCard}>
          <div className={styles.profileAvatar}>
            {student.full_name?.[0] || student.name?.[0] || 'T'}
          </div>
          <div className={styles.profileInfo}>
            <h3 className={styles.profileName}>{student.full_name || student.name}</h3>
            <span className={styles.profileRole}>NajotEdu Talabasi</span>
            <div className={styles.profileGroups}>
              {groupsList.map((g, i) => (
                <span key={i} className={styles.groupBadge}>
                  {g}
                </span>
              ))}
              {groupsList.length === 0 && <span className={styles.noGroups}>Guruhlari mavjud emas</span>}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Telefon Raqami</span>
            <span className={styles.detailVal}>{student.phone || "Kiritilmagan"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Elektron Pochta (Email)</span>
            <span className={styles.detailVal}>{student.email || "Kiritilmagan"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Tug'ilgan Sanasi</span>
            <span className={styles.detailVal}>{student.dob || student.date_of_birth || "Kiritilmagan"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Manzili</span>
            <span className={styles.detailVal}>{student.address || "Kiritilmagan"}</span>
          </div>
          <div className={`${styles.detailItem} ${styles.gridSpan}`}>
            <span className={styles.detailLabel}>Tizimga Qo'shilgan Sana</span>
            <span className={styles.detailVal}>
              {student.created_at ? new Date(student.created_at).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' }) : "Kiritilmagan"}
            </span>
          </div>
        </div>

        <div className={styles.formActions}>
          <button className={styles.closeActionBtn} onClick={onClose}>
            Yopish
          </button>
        </div>
      </div>
    </div>
  )
}

// ── DELETE CONFIRMATION MODAL ───────────────────────────────────────────────
export function DeleteStudentModal({ student, onClose, onConfirm }) {
  if (!student) return null

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={`${styles.modalContent} ${styles.deleteModal}`}>
        <div className={styles.warningHeader}>
          <div className={styles.warningIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <h2 className={styles.modalTitle}>Talabani o'chirish</h2>
        </div>

        <p className={styles.deleteWarningText}>
          Haqiqatan ham talaba <strong>{student.full_name || student.name}</strong>ni platformadan o'chirib tashlamoqchimisiz?
        </p>
        <p className={styles.deleteSubText}>
          Ushbu harakatni qaytarib bo'lmaydi va ushbu talabaning barcha guruh ma'lumotlari tizimdan o'chiriladi.
        </p>

        <div className={styles.formActions}>
          <button className={styles.cancelBtn} onClick={onClose}>
            Bekor qilish
          </button>
          <button className={styles.deleteConfirmBtn} onClick={onConfirm}>
            O'chirish
          </button>
        </div>
      </div>
    </div>
  )
}
