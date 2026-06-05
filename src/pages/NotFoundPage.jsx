// ─── NotFoundPage ─────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.msg}>Sahifa topilmadi</p>
      <Link to="/" className={styles.link}>Bosh sahifaga qaytish</Link>
    </div>
  )
}
