import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_TEMPLATES = [
  { id: 1, title: 'To\'lov eslatmasi (SMS)', text: 'Hurmatli talaba! Kurs uchun oylik to\'lov qilish muddati keldi. Iltimos, to\'lovni vaqtida amalga oshiring. Rahmat!' },
  { id: 2, title: 'Dars qoldirish ogohlantirishi', text: 'Salom! Siz bugun guruh darsida qatnashmadingiz. Iltimos, absensiya sababini xabar qiling yoki mentoringiz bilan bog\'laning.' },
  { id: 3, title: 'Yangi dars boshlanishi tabrigi', text: 'Tabriklaymiz! Sizning Bootcamp guruh darslaringiz ertadan boshlanadi. Dars boshlanish vaqti: 09:30. Kechikmang!' },
]

export default function MessagesPage() {
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES)
  const [recipient, setRecipient] = useState('students') // 'all', 'teachers', 'students'
  const [messageText, setMessageText] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newTemplateTitle, setNewTemplateTitle] = useState('')
  const [newTemplateText, setNewTemplateText] = useState('')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleSelectTemplate = (text) => {
    setMessageText(text)
    addToast('success', 'Shablon matni yuklandi!')
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!messageText.trim()) {
      addToast('error', 'Xabar matni bo\'sh bo\'lishi mumkin emas!')
      return
    }
    addToast('success', `Xabarlar ${recipient === 'students' ? 'Talabalar' : recipient === 'teachers' ? 'Mentorlar' : 'Barcha'} guruhlariga muvaffaqiyatli jo\'natildi!`)
    setMessageText('')
  }

  const handleCreateTemplate = (e) => {
    e.preventDefault()
    if (!newTemplateTitle.trim() || !newTemplateText.trim()) return
    const newTemp = {
      id: Date.now(),
      title: newTemplateTitle,
      text: newTemplateText,
    }
    setTemplates((prev) => [newTemp, ...prev])
    addToast('success', 'Yangi xabar shabloni yaratildi!')
    setIsModalOpen(false)
    setNewTemplateTitle('')
    setNewTemplateText('')
  }

  return (
    <ManagementPage title="Xabar Yuborish" subtitle="O'quvchi va o'qituvchilarga tizimli SMS hamda bildirishnomalar yuborish bo'limi">
      <div className={styles.container}>
        
        {/* Double Column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          {/* Messages Form Card */}
          <div className={styles.coinAdjustWrap}>
            <h3 className={styles.modalTitle} style={{ margin: 0, borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>
              Xabar yozish va jo'natish
            </h3>
            <form onSubmit={handleSendMessage} className={styles.form} style={{ marginTop: '10px' }}>
              <div className={styles.field}>
                <label className={styles.label}>Kimga yuboriladi (Qabul qiluvchilar)</label>
                <select
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className={styles.select}
                >
                  <option value="students">Barcha faol talabalarga</option>
                  <option value="teachers">Barcha mentorlarga (Teachers)</option>
                  <option value="all">Markazning barcha xodim va talabalariga</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Xabar matni</label>
                <textarea
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Yuboriladigan xabar matnini kiriting (yoki quyidagi shablonlardan birini bosing)..."
                  className={styles.textarea}
                  style={{ minHeight: '160px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" className={styles.secondaryBtn} onClick={() => { setMessageText(''); addToast('warning', 'Matn tozalandi') }}>
                  Tozalash
                </button>
                <button type="submit" className={styles.primaryBtn}>
                  Xabarni yuborish (SMS Broadcast)
                </button>
              </div>
            </form>
          </div>

          {/* Templates Deck */}
          <div className={styles.container}>
            <div className={styles.actionBar} style={{ padding: '8px 16px' }}>
              <span className={styles.statLabel} style={{ fontSize: '13px', fontStyle: 'normal' }}>Xabar Shablonlari</span>
              <button className={styles.primaryBtn} style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => setIsModalOpen(true)}>
                + Yangi shablon
              </button>
            </div>
            
            <div className={styles.templatesGrid} style={{ gridTemplateColumns: '1fr', gap: '12px' }}>
              {templates.map((temp) => (
                <div key={temp.id} className={styles.templateCard} style={{ cursor: 'pointer' }} onClick={() => handleSelectTemplate(temp.text)}>
                  <div className={styles.templateHeader}>
                    <h4 className={styles.templateTitle}>{temp.title}</h4>
                    <span className={styles.actionBtn} style={{ fontSize: '11px' }}>Qo'llash</span>
                  </div>
                  <p className={styles.templateBody}>{temp.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi xabar shabloni yaratish</h3>
              <form onSubmit={handleCreateTemplate} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Shablon nomi / sarlavhasi</label>
                  <input
                    type="text"
                    required
                    value={newTemplateTitle}
                    onChange={(e) => setNewTemplateTitle(e.target.value)}
                    placeholder="Masalan: Kurs tugashi tabrigi"
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Shablon matni</label>
                  <textarea
                    required
                    value={newTemplateText}
                    onChange={(e) => setNewTemplateText(e.target.value)}
                    placeholder="Standart xabar matnini yozing..."
                    className={styles.textarea}
                    style={{ minHeight: '100px' }}
                  />
                </div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.cancelBtn} onClick={() => setIsModalOpen(false)}>
                    Bekor qilish
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    Shablonni yaratish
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
