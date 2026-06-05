// ─── DarsJadvali ──────────────────────────────────────────────────────────────
import { useState } from 'react'
import { IconChevronDown } from '../ui/Icons'
import styles from './DarsJadvali.module.css'

const SCHEDULE_DATA = [
  { id: 1, time: '08:00 – 09:30', subject: 'Matematika',  teacher: 'A. Karimov',   room: '101',   day: 'Dushanba'   },
  { id: 2, time: '09:45 – 11:15', subject: 'Fizika',       teacher: 'B. Rahimov',   room: '202',   day: 'Dushanba'   },
  { id: 3, time: '11:30 – 13:00', subject: 'Ingliz tili',  teacher: 'C. Nazarova',  room: '303',   day: 'Seshanba'   },
  { id: 4, time: '14:00 – 15:30', subject: 'Informatika',  teacher: 'D. Toshmatov', room: 'Lab-1', day: 'Chorshanba' },
  { id: 5, time: '15:45 – 17:15', subject: 'Kimyo',        teacher: 'E. Yusupov',   room: '104',   day: 'Payshanba'  },
]

export default function DarsJadvali() {
  const [open, setOpen] = useState(false)

  return (
    <section
      className={styles.wrapper}
      style={{ animationDelay: '320ms' }}
    >
      {/* Header / toggle */}
      <button
        type="button"
        className={styles.header}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="dars-jadvali-body"
      >
        <span className={styles.title}>Dars Jadvali</span>
        <span className={`${styles.chevron} ${open ? styles.open : ''}`}>
          <IconChevronDown size={18} />
        </span>
      </button>

      {/* Collapsible body */}
      <div
        id="dars-jadvali-body"
        className={`${styles.body} ${open ? styles.bodyOpen : ''}`}
      >
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Vaqt</th>
                <th>Fan</th>
                <th>O'qituvchi</th>
                <th>Xona</th>
                <th>Kun</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE_DATA.map((row) => (
                <tr key={row.id}>
                  <td className={styles.time}>{row.time}</td>
                  <td className={styles.subject}>{row.subject}</td>
                  <td>{row.teacher}</td>
                  <td>
                    <span className={styles.roomBadge}>{row.room}</span>
                  </td>
                  <td className={styles.day}>{row.day}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
