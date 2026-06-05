import { useState, useEffect } from 'react'
import styles from './TeacherModals.module.css'

// ── ADD / EDIT MODAL ──────────────────────────────────────────────────────────
export function AddEditTeacherModal({ teacher, onClose, onSave }) {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [dob, setDob] = useState('')
  const [address, setAddress] = useState('')
  const [coins, setCoins] = useState(0)
  const [groups, setGroups] = useState('')
  const [photo, setPhoto] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  // Pre-populate if editing
  useEffect(() => {
    if (teacher) {
      setFullName(teacher.full_name || teacher.name || '')
      setPhone(teacher.phone || '')
      setEmail(teacher.email || '')
      setDob(teacher.dob || teacher.date_of_birth || '')
      setAddress(teacher.address || '')
      setCoins(teacher.coins || teacher.coin_balance || 0)
      setGroups(
        Array.isArray(teacher.groups)
          ? teacher.groups.join(', ')
          : teacher.groups || ''
      )
    }
  }, [teacher])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!fullName || !phone) return

    // Parse groups
    const groupsArray = groups
      .split(',')
      .map((g) => g.trim())
      .filter((g) => g.length > 0)

    onSave({
      id: teacher?.id,
      full_name: fullName,
      phone,
      email,
      address,
      created_at: teacher?.created_at || new Date().toISOString(),
      dob,
      coins: Number(coins),
      groups: groupsArray,
      photo: teacher?.photo || 'default_avatar.png',
    })
  }

  // Simulated drag & drop photo mock
  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => {
    setDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setPhoto(e.dataTransfer.files[0].name)
    }
  }

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {teacher ? "O'qituvchi ma'lumotlarini tahrirlash" : "Yangi o'qituvchi qo'shish"}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Yopish">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            {/* Full Name */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Ism va Familiya <span className={styles.required}>*</span></label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masalan: Qwerty Qwert"
                required
                className={styles.input}
              />
            </div>

            {/* Phone Number */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Telefon Raqami <span className={styles.required}>*</span></label>
              <div className={styles.phoneInputWrap}>
                <span className={styles.phonePrefix}>+998</span>
                <input
                  type="text"
                  value={phone.replace('+998', '').trim()}
                  onChange={(e) => setPhone('+998 ' + e.target.value.trim())}
                  placeholder="(33) 408-28-08"
                  required
                  className={styles.inputPhone}
                />
              </div>
            </div>

            {/* Email */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Elektron Pochta (Email)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="masalan@educoin.uz"
                className={styles.input}
              />
            </div>

            {/* Date of Birth */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Tug'ilgan Sanasi</label>
              <input
                type="text"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                placeholder="Masalan: 24 Jan 2022"
                className={styles.input}
              />
            </div>

            {/* Groups */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Guruhlari (Vergül bilan ajrating)</label>
              <input
                type="text"
                value={groups}
                onChange={(e) => setGroups(e.target.value)}
                placeholder="IELTS Advanced, IELTS Standard, N105"
                className={styles.input}
              />
            </div>

            {/* Address */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Yashash Manzili (Shahar / Tuman)</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Masalan: Toshkent sh., Chilonzor"
                className={styles.input}
              />
            </div>

            {/* Starting Coins */}
            <div className={styles.inputWrap}>
              <label className={styles.label}>Dastlabki EduCoin Balansi</label>
              <div className={styles.coinInputWrap}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={styles.goldCoinIcon}>
                  <circle cx="12" cy="12" r="10" fill="#f59e0b"/>
                  <text x="12" y="15.5" textAnchor="middle" fontSize="10" fill="white" fontWeight="950">$</text>
                </svg>
                <input
                  type="number"
                  value={coins}
                  onChange={(e) => setCoins(Math.max(0, parseInt(e.target.value) || 0))}
                  min="0"
                  className={styles.inputCoin}
                />
              </div>
            </div>

            {/* Photo Mock Drag/Drop */}
            <div className={styles.inputWrapFull}>
              <label className={styles.label}>O'qituvchi Rasmi (Avatar)</label>
              <div
                className={`${styles.dragDropArea} ${dragOver ? styles.dragOver : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.uploadIcon}>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                {photo ? (
                  <span className={styles.uploadedText}>Yuklandi: <strong>{photo}</strong></span>
                ) : (
                  <span className={styles.uploadText}>
                    Rasm faylini sudrab keling yoki <strong>Tanlang</strong>
                  </span>
                )}
                <span className={styles.uploadSubtext}>PNG, JPG formatlar (Tavsiya etilgan: 1:1 kvadrat)</span>
              </div>
            </div>
          </div>

          <div className={styles.formActions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Bekor qilish
            </button>
            <button type="submit" className={styles.submitBtn}>
              {teacher ? "Saqlash" : "Qo'shish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── DELETE MODAL ──────────────────────────────────────────────────────────────
export function DeleteTeacherModal({ teacher, onClose, onConfirm }) {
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
          <h2 className={styles.modalTitle}>O'qituvchini o'chirish</h2>
        </div>

        <p className={styles.deleteWarningText}>
          Haqiqatan ham o'qituvchi <strong>{teacher?.full_name || teacher?.name}</strong>ni platformadan o'chirib tashlamoqchimisiz?
        </p>
        <p className={styles.deleteSubText}>
          Ushbu harakatni qaytarib bo'lmaydi va ushbu o'qituvchining barcha guruh aloqalari uziladi.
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

// ── VIEW DETAILS MODAL ────────────────────────────────────────────────────────
export function ViewTeacherModal({ teacher, onClose }) {
  // Pre-generate a list of mockup ledger transactions to make the UI look premium!
  const mockLedger = [
    { id: 1, type: 'plus', amount: 500, reason: "IELTS Advanced uy vazifalarini tekshirgani uchun", date: "01 Jun 2026" },
    { id: 2, type: 'minus', amount: 200, reason: "Platforma sovg'alar do'konidan sovg'a sotib oldi", date: "28 May 2026" },
    { id: 3, type: 'plus', amount: 1500, reason: "Oylik faollik ko'rsatkichi eng yaxshi bo'lgani uchun", date: "24 May 2026" },
    { id: 4, type: 'plus', amount: 300, reason: "Yangi guruh darslarini muvaffaqiyatli boshlagani uchun", date: "15 May 2026" },
  ]

  const totalBalance = teacher?.coins || teacher?.coin_balance || 0
  const groupsList = Array.isArray(teacher?.groups) ? teacher.groups : [teacher?.groups].filter(Boolean)

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={`${styles.modalContent} ${styles.viewModal}`}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>O'qituvchi Ma'lumotlari</h2>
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
            {teacher?.photo && teacher.photo !== 'default_avatar.png' ? (
              <div className={styles.avatarImgMock}>
                {teacher.full_name?.[0] || teacher.name?.[0] || 'O'}
              </div>
            ) : (
              <div className={styles.avatarPlaceholder}>
                {teacher?.full_name?.[0] || teacher?.name?.[0] || 'O'}
              </div>
            )}
          </div>
          <div className={styles.profileInfo}>
            <h3 className={styles.profileName}>{teacher?.full_name || teacher?.name}</h3>
            <span className={styles.profileRole}>Bosh O'qituvchi / Akademik Mentor</span>
            <div className={styles.profileGroups}>
              {groupsList.map((g, i) => (
                <span key={i} className={styles.groupBadge}>
                  {g}
                </span>
              ))}
              {groupsList.length === 0 && <span className={styles.noGroups}>Guruhlari mavjud emas</span>}
            </div>
          </div>

          {/* Balanced Coins Box */}
          <div className={styles.coinBalanceBox}>
            <span className={styles.coinLabel}>Joriy Balansi</span>
            <div className={styles.coinValueWrap}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={styles.goldCoinIcon}>
                <circle cx="12" cy="12" r="10" fill="#f59e0b"/>
                <circle cx="12" cy="12" r="7" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" />
                <text x="12" y="15.5" textAnchor="middle" fontSize="10" fill="white" fontWeight="950">$</text>
              </svg>
              <span className={styles.coinCount}>{(totalBalance).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Telefon Raqami</span>
            <span className={styles.detailVal}>{teacher?.phone || "Kiritilmagan"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Elektron Pochta (Email)</span>
            <span className={styles.detailVal}>{teacher?.email || "pochta@educoin.uz"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Tug'ilgan Sanasi</span>
            <span className={styles.detailVal}>{teacher?.dob || teacher?.date_of_birth || "24 Jan 2022"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Platformaga Qo'shilgan Sana</span>
            <span className={styles.detailVal}>
              {teacher?.created_at ? new Date(teacher.created_at).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' }) : "24 Jan 2022"}
            </span>
          </div>
          <div className={`${styles.detailItem} ${styles.gridSpan}`}>
            <span className={styles.detailLabel}>Yashash Manzili</span>
            <span className={styles.detailVal}>{teacher?.address || "Toshkent shahri, Chilonzor tumani"}</span>
          </div>
        </div>

        {/* Ledger Transaction History (Coin History) */}
        <div className={styles.ledgerSection}>
          <h4 className={styles.ledgerTitle}>Tranzaksiyalar Tarixi (EduCoin Ledger)</h4>
          <div className={styles.ledgerList}>
            {mockLedger.map((t) => (
              <div key={t.id} className={styles.ledgerRow}>
                <div className={styles.ledgerRowLeft}>
                  <div className={`${styles.amountIndicator} ${t.type === 'plus' ? styles.indicatorPlus : styles.indicatorMinus}`}>
                    {t.type === 'plus' ? '+' : '-'}
                  </div>
                  <div className={styles.ledgerTextWrap}>
                    <span className={styles.ledgerReason}>{t.reason}</span>
                    <span className={styles.ledgerDate}>{t.date}</span>
                  </div>
                </div>
                <div className={`${styles.ledgerAmount} ${t.type === 'plus' ? styles.amountPlus : styles.amountMinus}`}>
                  {t.type === 'plus' ? '+' : '-'}{t.amount} EC
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
