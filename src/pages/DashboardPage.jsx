// ─── DashboardPage ────────────────────────────────────────────────────────────
import { useAuth }    from '../hooks/useAuth'
import StatCard       from '../components/dashboard/StatCard'
import DarsJadvali    from '../components/dashboard/DarsJadvali'
import {
  IconUsers, IconBook, IconStudents,
  IconGift, IconClasses,
} from '../components/ui/Icons'
import { COLORS } from '../utils/tokens'
import styles     from './DashboardPage.module.css'

// ── Stat card data ────────────────────────────────────────────────────────────
const STATS = [
  {
    id: 'sinflar',
    label: 'Sinflar',
    value: 0,
    icon: <IconClasses  size={24} color={COLORS.pink} strokeWidth={1.6} />,
  },
  {
    id: 'fanlar',
    label: 'Fanlar',
    value: 0,
    icon: <IconBook     size={24} color={COLORS.pink} strokeWidth={1.6} />,
  },
  {
    id: 'talabalar',
    label: 'Talabalar',
    value: 1,
    icon: <IconStudents size={24} color={COLORS.pink} strokeWidth={1.6} />,
  },
  {
    id: 'sovgalar',
    label: "Sovg'alar",
    value: 3,
    icon: <IconGift     size={24} color={COLORS.pink} strokeWidth={1.6} />,
  },
  {
    id: 'oqituvchilar',
    label: "O'qituvchilar",
    value: 0,
    icon: <IconUsers    size={24} color={COLORS.pink} strokeWidth={1.6} />,
  },
]

export default function DashboardPage() {
  const { user } = useAuth()

  // Derive display name from various possible user shapes
  const displayName =
    user?.name        ||
    user?.first_name  ||
    user?.username    ||
    'creator'

  return (
    <div className={styles.page}>
      {/* ── Greeting ── */}
      <header className={styles.greeting}>
        <h1 className={styles.greetingTitle}>
          Salom, {displayName}!
        </h1>
        <p className={styles.greetingSubtitle}>
          EduCoin platformasiga xush kelibsiz!
        </p>
      </header>

      {/* ── Stats grid ── */}
      <section
        className={styles.statsGrid}
        aria-label="Statistika ko'rsatkichlari"
      >
        {STATS.map((stat, i) => (
          <StatCard
            key={stat.id}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            animDelay={i * 65}
          />
        ))}
      </section>

      {/* ── Schedule ── */}
      <DarsJadvali />
    </div>
  )
}
