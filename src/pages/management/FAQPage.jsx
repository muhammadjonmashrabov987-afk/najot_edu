import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_FAQS = [
  { id: 1, q: 'Darslar qaysi kunlari va qay tarzda bo\'lib o\'tadi?', a: 'Darslarimiz haftada 3 kun, dushanba-juma kunlari guruh shartnomasiga muvofiq amaliy va nazariy ko\'rinishda, professional xonalarda olib boriladi.' },
  { id: 2, q: 'To\'lovlarni qanday amalga oshirish mumkin?', a: 'To\'lovlarni Click, Payme ilovalari orqali masofaviy, yoki markazimiz filiallarining o\'zida naqd / bank kartalari vositasida amalga oshirish mumkin.' },
  { id: 3, q: 'Kursni muvaffaqiyatli yakunlagach sertifikat beriladimi?', a: 'Ha! Yakuniy imtihon va test topshiriqlarini 80% dan yuqori natija bilan yakunlagan barcha talabalarga maxsus bitiruv sertifikatlari taqdim etiladi.' },
  { id: 4, q: 'O\'qish davomida necha marta absensiya qilishga ruxsat bor?', a: 'Kurs davomida sababsiz dars qoldirishlar 3 martadan oshmasligi kerak. Kasallik yoki favqulodda vaziyatlarda esa sabab kiritilishi shart.' },
]

export default function FAQPage() {
  const [faqs, setFaqs] = useState(INITIAL_FAQS)
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newQ, setNewQ] = useState('')
  const [newA, setNewA] = useState('')
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id)
  }

  const handleAddFaq = (e) => {
    e.preventDefault()
    if (!newQ.trim() || !newA.trim()) return
    const newFaq = {
      id: Date.now(),
      q: newQ,
      a: newA,
    }
    setFaqs((prev) => [newFaq, ...prev])
    addToast('success', 'Yangi FAQ savol-javobi muvaffaqiyatli kiritildi!')
    setIsModalOpen(false)
    setNewQ('')
    setNewA('')
  }

  const filtered = faqs.filter((f) =>
    f.q.toLowerCase().includes(search.toLowerCase()) ||
    f.a.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <ManagementPage title="FAQ" subtitle="EduCoin talabalari va ota-onalariga taqdim etiladigan tez-tez so'raladigan savollar boshqaruvi">
      <div className={styles.container}>
        
        {/* Metric stats */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami FAQ savollari</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{faqs.length} ta savol</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Eng ko'p ochilgani</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--primary)' }}>To'lov qoidalari</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Holati</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>Tizimli FAQ</span>
            </div>
          </div>
        </header>

        {/* Action bar */}
        <section className={styles.actionBar}>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="FAQ savollarini qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <button className={styles.primaryBtn} onClick={() => setIsModalOpen(true)}>
            + Yangi FAQ Savol
          </button>
        </section>

        {/* FAQ Accordion list */}
        <div className={styles.faqList}>
          {filtered.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div key={faq.id} className={styles.faqItem}>
                <button className={styles.faqQuestionRow} onClick={() => toggleAccordion(faq.id)}>
                  <span>{faq.q}</span>
                  <span className={`${styles.faqChevron} ${isOpen ? styles.faqChevronOpen : ''}`}>
                    ▼
                  </span>
                </button>
                {isOpen && (
                  <div className={styles.faqAnswer}>
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className={styles.noData} style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
              Qidiruv bo'yicha hech qanday FAQ topilmadi.
            </div>
          )}
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Yangi FAQ savol-javobi kiritish</h3>
              <form onSubmit={handleAddFaq} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>Savol matni</label>
                  <input
                    type="text"
                    required
                    value={newQ}
                    onChange={(e) => setNewQ(e.target.value)}
                    placeholder="Masalan: Dars qoldirganda coin ayiriladimi?"
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Javob batafsil izohi</label>
                  <textarea
                    required
                    value={newA}
                    onChange={(e) => setNewA(e.target.value)}
                    placeholder="Savolning batafsil javobini yozing..."
                    className={styles.textarea}
                    style={{ minHeight: '120px' }}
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
