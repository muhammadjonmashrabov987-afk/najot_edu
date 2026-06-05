import { useState } from 'react'
import ManagementPage from '../../components/management/ManagementPage'
import ToastNotification from '../../components/ui/ToastNotification'
import styles from './ManagementPageItems.module.css'

const INITIAL_RULES = [
  { id: 1, title: 'Darsda qatnashganlik uchun (Keldi)', desc: 'Talaba har bir kelgan darsi uchun beriladigan standart rag\'bat', amount: 5 },
  { id: 2, title: 'Uy vazifasini o\'z vaqtida topshirish', desc: 'Uy vazifasini belgilangan vaqtdan kechiktirmay topshirganda beriladi', amount: 15 },
  { id: 3, title: 'Uy vazifasini to\'liq va to\'g\'ri bajarish', desc: 'Mentor vazifani 100% to\'g\'ri deb qabul qilganida qo\'shiladi', amount: 20 },
  { id: 4, title: 'Hafta davomida 100% davomat qilish', desc: 'Dushanba-Juma darslarining barchasiga kelganda beriladi', amount: 25 },
  { id: 5, title: 'Oylik yakuniy imtihondan yuqori ball olish', desc: 'Choraklik yoki oylik testdan 90 dan baland natija qayd etilganda', amount: 50 },
]

export default function CoinPage() {
  const [rules, setRules] = useState(INITIAL_RULES)
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const handleAmountChange = (id, nextVal) => {
    const cleanVal = parseInt(nextVal) || 0
    setRules((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          return { ...r, amount: cleanVal }
        }
        return r
      })
    )
  }

  const handleSaveRules = () => {
    addToast('success', 'Coin taqsimoti sozlamalari muvaffaqiyatli yangilandi!')
  }

  return (
    <ManagementPage title="Coin" subtitle="Talabalarni rag'batlantirish uchun beriladigan EduCoin qoidalari sozlamalari">
      <div className={styles.container}>
        
        {/* Metric widgets */}
        <header className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Aktiv qoidalar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>{rules.length} ta rag'bat</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Maksimal bir martalik coin</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal} style={{ color: 'var(--gold)' }}>
                {Math.max(...rules.map(r => r.amount))} coin
              </span>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>Jami sozlamalar</span>
            <div className={styles.statValRow}>
              <span className={styles.statVal}>Tizimli</span>
            </div>
          </div>
        </header>

        {/* Coin Rule Editor */}
        <div className={styles.coinAdjustWrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '12px', marginBottom: '10px' }}>
            <h3 className={styles.modalTitle} style={{ margin: 0 }}>Coin taqsimlash qoidalari</h3>
            <button className={styles.primaryBtn} onClick={handleSaveRules}>
              Sozlamalarni saqlash
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {rules.map((rule) => (
              <div key={rule.id} className={styles.coinRuleRow}>
                <div className={styles.coinRuleLabelWrap}>
                  <span className={styles.coinRuleTitle}>{rule.title}</span>
                  <span className={styles.coinRuleDesc}>{rule.desc}</span>
                </div>
                <div className={styles.coinAmountInputWrap}>
                  <input
                    type="number"
                    value={rule.amount}
                    onChange={(e) => handleAmountChange(rule.id, e.target.value)}
                    className={styles.coinInput}
                  />
                  <span className={styles.coinSuffix}>coin</span>
                </div>
              </div>
            ))}
          </div>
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
