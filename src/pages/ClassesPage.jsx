import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import ToastNotification from '../components/ui/ToastNotification'
import {
  IconSearch,
  IconChevronDown,
  IconCalendar,
} from '../components/ui/Icons'
import styles from './ClassesPage.module.css'

// ── Mock Initial Groups Data ──────────────────────────────────────────────────
const INITIAL_GROUPS = [
  {
    id: 'n26',
    name: 'Bootcamp Full Stack N26',
    course: 'Backend',
    mentor: 'Mohirbek',
    studentsCount: 5,
    status: 'ACTIVE',
    progress: 35,
  },
  {
    id: 'ielts_adv',
    name: 'IELTS Advanced Group',
    course: 'English',
    mentor: 'Qwerty Qwert',
    studentsCount: 12,
    status: 'ACTIVE',
    progress: 75,
  },
  {
    id: 'kids_star',
    name: 'Kids English Starter',
    course: 'English',
    mentor: 'Malika Karimova',
    studentsCount: 8,
    status: 'ACTIVE',
    progress: 15,
  },
]

// ── Mock Students for Attendance Matrix ────────────────────────────────────────
const MOCK_ATTENDANCE_STUDENTS = [
  { id: 1, name: 'Ali Valiyev', status: 'present' },
  { id: 2, name: 'Salim Qodirov', status: 'absent' },
  { id: 3, name: 'Bobur', status: 'late' },
  { id: 4, name: 'Qodir Salimov', status: 'present' },
  { id: 5, name: 'Zuhriddin', status: 'present' },
]

export default function ClassesPage() {
  const [selectedGroupId, setSelectedGroupId] = useState(null)
  const [activeTab, setActiveTab] = useState('details') // 'details', 'lessons', 'attendance'

  // State for interactive dates (taught vs untaught checkmarks)
  const [dateBlocks, setDateBlocks] = useState([
    { id: 1, date: 'May 2', taught: true },
    { id: 2, date: 'May 5', taught: true },
    { id: 3, date: 'May 7', taught: true },
    { id: 4, date: 'May 9', taught: true },
    { id: 5, date: 'May 12', taught: true },
    { id: 6, date: 'May 14', taught: true },
    { id: 7, date: 'May 16', taught: true },
    { id: 8, date: 'May 19', taught: false },
    { id: 9, date: 'May 21', taught: false },
  ])

  // State for lessons list (Tab 2)
  const [lessons, setLessons] = useState([
    { id: 1, topic: 'HTML Basics', participants: 5, progress: 100, startTime: '09:30', endTime: '12:30', date: '02.05.2026' },
    { id: 2, topic: 'Introduction to CSS', participants: 5, progress: 100, startTime: '09:30', endTime: '12:30', date: '05.05.2026' },
    { id: 3, topic: 'Node.js Basics', participants: 5, progress: 80, startTime: '09:30', endTime: '12:30', date: '12.05.2026' },
    { id: 4, topic: 'Express.js Routing', participants: 5, progress: 40, startTime: '09:30', endTime: '12:30', date: '16.05.2026' },
    { id: 5, topic: 'Database Models & SQL', participants: 5, progress: 0, startTime: '09:30', endTime: '12:30', date: '19.05.2026' },
  ])

  // State for attendance students (Tab 3)
  const [attendanceStudents, setAttendanceStudents] = useState(MOCK_ATTENDANCE_STUDENTS)

  // Calendar parameters (Tab 3)
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(21)
  const [attendanceOption, setAttendanceOption] = useState('curriculum') // 'curriculum' or 'other'
  const [lessonTopicText, setLessonTopicText] = useState('Node.js Advanced Routing')
  const [lessonNotesText, setLessonNotesText] = useState('Please review SQL queries before tomorrow\'s class.')

  // Drawer (Homework form) state (Tab 2)
  const [homeworkDrawerOpen, setHomeworkDrawerOpen] = useState(false)
  const [homeworkTopic, setHomeworkTopic] = useState('HTML Basics')
  const [homeworkDesc, setHomeworkDesc] = useState('')
  const [homeworkFile, setHomeworkFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  // Toast states
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  // ── Handlers ───────────────────────────────────────────────────────────────
  const toggleDateTaught = (id, dateStr) => {
    setDateBlocks((prev) =>
      prev.map((block) => {
        if (block.id === id) {
          const nextState = !block.taught
          addToast(
            nextState ? 'success' : 'error',
            `${dateStr} dars holati ${nextState ? '"O\'tildi"' : '"O\'tilmadi"'} deb belgilandi!`
          )
          return { ...block, taught: nextState }
        }
        return block
      })
    )
  }

  const handleStudentAttendanceChange = (studentId, studentName, nextStatus) => {
    setAttendanceStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          addToast(
            nextStatus === 'present' ? 'success' : nextStatus === 'absent' ? 'error' : 'warning',
            `${studentName} bugun ${nextStatus === 'present' ? '"Keldi"' : nextStatus === 'absent' ? '"Kelmadi"' : '"Kechikdi"'} deb belgilandi.`
          )
          return { ...s, status: nextStatus }
        }
        return s
      })
    )
  }

  const handleSaveAttendance = () => {
    addToast('success', "Akademik davomat ro'yxati muvaffaqiyatli saqlandi!")
  }

  const handleSaveHomework = (e) => {
    e.preventDefault()
    if (!homeworkTopic || !homeworkDesc) {
      addToast('error', "Mavzu va tavsif maydonlari to'ldirilishi shart!")
      return
    }

    // Append a mock lesson/homework row to Tab 2 table
    const newLesson = {
      id: Date.now(),
      topic: `${homeworkTopic}: ${homeworkDesc.slice(0, 20)}...`,
      participants: 5,
      progress: 0,
      startTime: '09:30',
      endTime: '12:30',
      date: new Date().toLocaleDateString('uz-UZ'),
    }

    setLessons((prev) => [newLesson, ...prev])
    addToast('success', `"${homeworkTopic}" mavzusi bo'yicha yangi uy vazifasi yaratildi!`)
    setHomeworkDrawerOpen(false)
    setHomeworkDesc('')
  }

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
      setHomeworkFile(e.dataTransfer.files[0].name)
    }
  }

  // Derive active group details
  const activeGroup = useMemo(() => {
    return INITIAL_GROUPS.find((g) => g.id === selectedGroupId)
  }, [selectedGroupId])

  return (
    <div className={styles.page}>
      {/* ── Groups List View ── */}
      {!selectedGroupId ? (
        <>
          <header className={styles.headerRow}>
            <div className={styles.titleArea}>
              <h1 className={styles.title}>Guruhlar</h1>
              <p className={styles.subtitle}>
                NajotEdu platformasidagi barcha faol o'quv guruhlari ro'yxati va ularning o'zlashtirish ko'rsatkichlari.
              </p>
            </div>
          </header>

          <section className={styles.groupsGrid} aria-label="Guruhlar ro'yxati">
            {INITIAL_GROUPS.map((g) => (
              <div
                key={g.id}
                className={styles.groupCard}
                onClick={() => {
                  setSelectedGroupId(g.id)
                  setActiveTab('details')
                }}
              >
                <div className={styles.groupCardHeader}>
                  <h2 className={styles.groupCardName}>{g.name}</h2>
                  <span className={styles.statusBadge}>{g.status}</span>
                </div>
                <div className={styles.groupCardDetails}>
                  <div className={styles.cardDetailRow}>
                    <span className={styles.cardDetailLabel}>Kurs:</span>
                    <span className={styles.cardDetailVal}>{g.course}</span>
                  </div>
                  <div className={styles.cardDetailRow}>
                    <span className={styles.cardDetailLabel}>Mentor:</span>
                    <span className={styles.cardDetailVal}>{g.mentor}</span>
                  </div>
                  <div className={styles.cardDetailRow}>
                    <span className={styles.cardDetailLabel}>Talabalar:</span>
                    <span className={styles.cardDetailVal}>{g.studentsCount} ta</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className={styles.progressSection}>
                  <div className={styles.progressTextRow}>
                    <span className={styles.progressLabel}>Darslar o'zlashtirilishi</span>
                    <span className={styles.progressPercent}>{g.progress}%</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressBar} style={{ width: `${g.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </section>
        </>
      ) : (
        /* ── Group Detail Workspace View (N26 Master Dashboard) ── */
        <div className={styles.workspace}>
          {/* Top Title Action Bar */}
          <div className={styles.workspaceHeader}>
            <div className={styles.workspaceTitleWrap}>
              <button
                className={styles.backBtn}
                onClick={() => setSelectedGroupId(null)}
                title="Guruhlar ro'yxatiga qaytish"
                aria-label="Orqaga"
              >
                ←
              </button>
              <h1 className={styles.workspaceTitle}>{activeGroup?.name}</h1>
              <span className={styles.workspaceStatusBadge}>Aktiv</span>
            </div>
            
            <button className={styles.secondaryBtn} onClick={() => addToast('success', "Guruh hisoboti yuklanmoqda...")}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}>
                <path d="M18 20V10M12 20V4M6 20v-6"></path>
              </svg>
              <span>Statistika</span>
            </button>
          </div>

          {/* Subheaders Tabs Control */}
          <div className={styles.tabList} role="tablist">
            <button
              className={`${styles.tabBtn} ${activeTab === 'details' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('details')}
              role="tab"
              aria-selected={activeTab === 'details'}
            >
              Ma'lumotlar
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === 'lessons' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('lessons')}
              role="tab"
              aria-selected={activeTab === 'lessons'}
            >
              Guruh darsliklari
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === 'attendance' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('attendance')}
              role="tab"
              aria-selected={activeTab === 'attendance'}
            >
              Akademik davomati
            </button>
          </div>

          {/* ── TAB CONTENT ── */}
          <div className={styles.tabContent}>
            
            {/* ── TAB 1: MA'LUMOTLAR & SCHEDULE (Pages 3 & 4) ── */}
            {activeTab === 'details' && (
              <div className={styles.detailsTabWrap}>
                <div className={styles.cardsGrid}>
                  {/* Group Mentor Card */}
                  <div className={styles.mentorCard}>
                    <div className={styles.cardHeaderPurple}>Guruh mentorlari</div>
                    <div className={styles.mentorCardBody}>
                      <div className={styles.mentorAvatar}>M</div>
                      <div className={styles.mentorInfo}>
                        <span className={styles.mentorLabel}>Teacher</span>
                        <h3 className={styles.mentorName}>Mohirbek</h3>
                      </div>
                    </div>
                  </div>

                  {/* Group Parameters Card */}
                  <div className={styles.parametersCard}>
                    <div className={styles.cardHeaderPurple}>Parametrlar</div>
                    <div className={styles.paramBody}>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>Kurs:</span>
                        <span className={styles.paramVal}>Backend</span>
                      </div>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>O'rta yosh:</span>
                        <span className={styles.paramVal}>21</span>
                      </div>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>O'quvchilar sig'imi:</span>
                        <span className={styles.paramVal}>20</span>
                      </div>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>Mavjud o'quvchilar:</span>
                        <span className={styles.paramVal}>5</span>
                      </div>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>O'quv oyidagi darslar soni:</span>
                        <span className={styles.paramVal}>20</span>
                      </div>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>Kurs davomiyligi (oy):</span>
                        <span className={styles.paramVal}>6.0</span>
                      </div>
                      <div className={styles.paramRow}>
                        <span className={styles.paramLabel}>Jami darslar soni:</span>
                        <span className={styles.paramVal}>20</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Class Schedule Section */}
                <div className={styles.scheduleSection}>
                  <h3 className={styles.sectionHeading}>Dars jadvali</h3>
                  <div className={styles.scheduleGrid}>
                    {/* Schedule block 1 */}
                    <div className={styles.scheduleCard}>
                      <div className={styles.scheduleCardHeader}>
                        <h4 className={styles.scheduleName}>Mohirbek</h4>
                        <span className={styles.scheduleRoom}>F2 Autodesk 18</span>
                      </div>
                      <div className={styles.scheduleCardInfo}>
                        <div className={styles.scheduleInfoRow}>
                          <span className={styles.scheduleInfoLabel}>Kunlar:</span>
                          <span className={styles.scheduleInfoVal}>Dushanba–Juma</span>
                        </div>
                        <div className={styles.scheduleInfoRow}>
                          <span className={styles.scheduleInfoLabel}>Vaqt:</span>
                          <span className={styles.scheduleInfoVal}>09:30–12:30</span>
                        </div>
                        <div className={styles.scheduleInfoRow}>
                          <span className={styles.scheduleInfoLabel}>Muddati:</span>
                          <span className={styles.scheduleInfoVal}>Jan 15, 2026 — Jun 27, 2026</span>
                        </div>
                      </div>
                    </div>

                    {/* Schedule block 2 */}
                    <div className={styles.scheduleCard}>
                      <div className={styles.scheduleCardHeader}>
                        <h4 className={styles.scheduleName}>Yusupova Barchinoy</h4>
                        <span className={styles.scheduleRoom}>F2 Autodesk 18</span>
                      </div>
                      <div className={styles.scheduleCardInfo}>
                        <div className={styles.scheduleInfoRow}>
                          <span className={styles.scheduleInfoLabel}>Kunlar:</span>
                          <span className={styles.scheduleInfoVal}>Dushanba–Juma</span>
                        </div>
                        <div className={styles.scheduleInfoRow}>
                          <span className={styles.scheduleInfoLabel}>Vaqt:</span>
                          <span className={styles.scheduleInfoVal}>08:00–09:30</span>
                        </div>
                        <div className={styles.scheduleInfoRow}>
                          <span className={styles.scheduleInfoLabel}>Muddati:</span>
                          <span className={styles.scheduleInfoVal}>Jan 15, 2026 — Jun 27, 2026</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Study Progress Calendar Date Blocks */}
                  <div className={styles.progressTimeline}>
                    <div className={styles.progressTimelineHeader}>
                      <h4 className={styles.progressTimelineTitle}>1-o'quv oyi</h4>
                      <button className={styles.viewAllLink} onClick={() => addToast('success', "Barcha oylik kalendar yuklanmoqda...")}>Barchasini ko'rish</button>
                    </div>

                    {/* Clickable Date Blocks */}
                    <div className={styles.dateBlocksGrid}>
                      {dateBlocks.map((b) => (
                        <button
                          key={b.id}
                          className={`${styles.dateBlock} ${b.taught ? styles.dateBlockTaught : ''}`}
                          onClick={() => toggleDateTaught(b.id, b.date)}
                          title={`Dars holatini o'zgartirish: ${b.date}`}
                        >
                          <span className={styles.dateBlockText}>{b.date}</span>
                          <div className={styles.checkIndicator}>
                            {b.taught ? (
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                            ) : (
                              <span className={styles.emptyDot} />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 2: GURUH DARSLIKLARI & HOMEWORK BUILDER (Pages 5 & 6) ── */}
            {activeTab === 'lessons' && (
              <div className={styles.lessonsTabWrap}>
                <div className={styles.lessonsActionBar}>
                  <div className={styles.lessonsSearchWrap}>
                    <span className={styles.lessonsSearchIcon}>
                      <IconSearch size={14} />
                    </span>
                    <input
                      type="search"
                      placeholder="Mavzuni qidirish..."
                      className={styles.lessonsSearchInput}
                    />
                  </div>
                  
                  <button 
                    className={styles.primaryBtn}
                    onClick={() => setHomeworkDrawerOpen(true)}
                    aria-label="Yangi uy vazifasi yaratish"
                  >
                    <span>+ Yangi vazifa yaratish</span>
                  </button>
                </div>

                {/* Lessons list table */}
                <div className={styles.lessonsTableCard}>
                  <div className={styles.lessonsTableWrap}>
                    <table className={styles.lessonsTable}>
                      <thead className={styles.lessonsThead}>
                        <tr>
                          <th className={styles.lessonsTh} style={{ width: '60px' }}>№</th>
                          <th className={styles.lessonsTh}>Mavzu</th>
                          <th className={styles.lessonsTh}>O'quvchilar</th>
                          <th className={styles.lessonsTh}>O'zlashtirish</th>
                          <th className={styles.lessonsTh}>Boshlanish vaqti</th>
                          <th className={styles.lessonsTh}>Tugash vaqti</th>
                          <th className={styles.lessonsTh}>Dars sanasi</th>
                        </tr>
                      </thead>
                      <tbody className={styles.lessonsTbody}>
                        {lessons.map((l, index) => (
                          <tr key={l.id} className={styles.lessonsTr}>
                            <td className={styles.lessonsTd} style={{ fontWeight: '700' }}>{index + 1}</td>
                            <td className={styles.lessonsTd} style={{ fontWeight: '700' }}>
                              <Link to={`/classes/lessons/${l.id}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                                {l.topic}
                              </Link>
                            </td>
                            <td className={styles.lessonsTd}>{l.participants} ta</td>
                            <td className={styles.lessonsTd}>
                              {/* Small progress bar */}
                              <div className={styles.rowProgressWrap}>
                                <div className={styles.rowProgressTrack}>
                                  <div className={styles.rowProgressBar} style={{ width: `${l.progress}%`, background: l.progress === 100 ? 'var(--success)' : 'var(--primary)' }} />
                                </div>
                                <span className={styles.rowProgressPercent}>{l.progress}%</span>
                              </div>
                            </td>
                            <td className={styles.lessonsTd}>{l.startTime}</td>
                            <td className={styles.lessonsTd}>{l.endTime}</td>
                            <td className={styles.lessonsTd}>
                              <span className={styles.lessonsDateBadge}>{l.date}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* ── PAGE 6: CREATE HOMEWORK SLIDE-OUT DRAWER ── */}
                {homeworkDrawerOpen && (
                  <div className={styles.drawerBackdrop} onClick={() => setHomeworkDrawerOpen(false)}>
                    <div className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
                      <div className={styles.drawerHeader}>
                        <div className={styles.drawerHeaderTitleWrap}>
                          <h2 className={styles.drawerTitle}>Yangi uy vazifasi yaratish</h2>
                          <p className={styles.drawerSubtitle}>Mavzu tanlang va dars uchun batafsil uy vazifasi tavsifini yozing.</p>
                        </div>
                        <button className={styles.drawerCloseBtn} onClick={() => setHomeworkDrawerOpen(false)} aria-label="Drawer yopish">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg>
                        </button>
                      </div>

                      <form onSubmit={handleSaveHomework} className={styles.drawerForm}>
                        <div className={styles.drawerFormScrollable}>
                          
                          {/* Topic Dropdown */}
                          <div className={styles.drawerField}>
                            <label className={styles.drawerLabel}>Mavzu tanlash <span className={styles.required}>*</span></label>
                            <select
                              value={homeworkTopic}
                              onChange={(e) => setHomeworkTopic(e.target.value)}
                              className={styles.drawerSelect}
                            >
                              <option value="HTML Basics">HTML Basics</option>
                              <option value="Introduction to CSS">Introduction to CSS</option>
                              <option value="Node.js Basics">Node.js Basics</option>
                              <option value="Express.js Routing">Express.js Routing</option>
                              <option value="Database Models & SQL">Database Models & SQL</option>
                            </select>
                          </div>

                          {/* Mock Rich Text Editor Description */}
                          <div className={styles.drawerField}>
                            <label className={styles.drawerLabel}>Vazifa tavsifi <span className={styles.required}>*</span></label>
                            <div className={styles.richEditorWrap}>
                              {/* Rich Toolbar */}
                              <div className={styles.richToolbar}>
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '# ')} title="Heading 1">H1</button>
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '## ')} title="Heading 2">H2</button>
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '### ')} title="Heading 3">H3</button>
                                <span className={styles.divider} />
                                <button type="button" className={styles.toolbarBtn} style={{ fontWeight: '800' }} onClick={() => setHomeworkDesc((d) => d + '**bold**')} title="Bold">B</button>
                                <button type="button" className={styles.toolbarBtn} style={{ fontStyle: 'italic' }} onClick={() => setHomeworkDesc((d) => d + '*italic*')} title="Italic">I</button>
                                <button type="button" className={styles.toolbarBtn} style={{ textDecoration: 'underline' }} onClick={() => setHomeworkDesc((d) => d + '<u>underline</u>')} title="Underline">U</button>
                                <span className={styles.divider} />
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '\n- item')} title="Bullet list">•</button>
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '\n1. item')} title="Numbered list">1.</button>
                                <span className={styles.divider} />
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '[label](url)')} title="Link">🔗</button>
                                <button type="button" className={styles.toolbarBtn} onClick={() => setHomeworkDesc((d) => d + '\n```js\ncode\n```')} title="Code block">&lt;&gt;</button>
                              </div>
                              <textarea
                                value={homeworkDesc}
                                onChange={(e) => setHomeworkDesc(e.target.value)}
                                placeholder="Uy vazifasi tavsifi va foydali ma'lumotlarni yozing (Markdown formatida yozish mumkin)..."
                                className={styles.richTextarea}
                                required
                              />
                            </div>
                          </div>

                          {/* Attachments drag & drop mock box */}
                          <div className={styles.drawerField}>
                            <label className={styles.drawerLabel}>Fayl biriktirish (Attachments)</label>
                            <div
                              className={`${styles.dragDropBox} ${dragOver ? styles.dragOver : ''}`}
                              onDragOver={handleDragOver}
                              onDragLeave={handleDragLeave}
                              onDrop={handleDrop}
                            >
                              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={styles.uploadIcon}>
                                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                              </svg>
                              {homeworkFile ? (
                                <span className={styles.uploadSuccessText}>Biriktirildi: <strong>{homeworkFile}</strong></span>
                              ) : (
                                <span className={styles.uploadText}>
                                  Faylni sudrab keling yoki <strong>Tanlang</strong>
                                </span>
                              )}
                              <span className={styles.uploadSubtext}>PDF, DOCX, PPTX, ZIP, JPG formatlari</span>
                            </div>
                          </div>
                        </div>

                        {/* Drawer Actions */}
                        <div className={styles.drawerFooter}>
                          <button type="button" className={styles.drawerCancelBtn} onClick={() => setHomeworkDrawerOpen(false)}>
                            Bekor qilish
                          </button>
                          <button type="button" className={styles.drawerDraftBtn} onClick={() => addToast('warning', "Qoralama muvaffaqiyatli saqlandi.")}>
                            Qoralama
                          </button>
                          <button type="submit" className={styles.drawerSaveBtn}>
                            Nashr etish
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── TAB 3: AKADEMIK DAVOMATI (Page 7) ── */}
            {activeTab === 'attendance' && (
              <div className={styles.attendanceTabWrap}>
                <div className={styles.attendanceGrid}>
                  
                  {/* May 2026 Calendar Grid */}
                  <div className={styles.calendarCard}>
                    <div className={styles.calendarHeader}>
                      <h4 className={styles.calendarMonthTitle}>May 2026</h4>
                      <div className={styles.calendarNavBtns}>
                        <button className={styles.calendarNavBtn} onClick={() => addToast('warning', "Oldingi oyga o'tish")}>&larr;</button>
                        <button className={styles.calendarNavBtn} onClick={() => addToast('warning', "Keyingi oyga o'tish")}>&rarr;</button>
                      </div>
                    </div>

                    {/* Month grid days */}
                    <div className={styles.calendarDaysHeader}>
                      <span>Du</span><span>Se</span><span>Ch</span><span>Pa</span><span>Ju</span><span>Sha</span><span>Yak</span>
                    </div>
                    <div className={styles.calendarMonthDays}>
                      {/* Empty pad offsets for starting day */}
                      <span className={styles.calendarOffsetDay} />
                      <span className={styles.calendarOffsetDay} />
                      <span className={styles.calendarOffsetDay} />
                      <span className={styles.calendarOffsetDay} />
                      {/* Grid days */}
                      {Array.from({ length: 31 }).map((_, i) => {
                        const dayNum = i + 1
                        const isSelected = dayNum === selectedCalendarDate
                        const isLessonDay = [2, 5, 7, 9, 12, 14, 16, 19, 21].includes(dayNum)

                        return (
                          <button
                            key={dayNum}
                            className={[
                              styles.calendarDay,
                              isSelected ? styles.calendarDayActive : '',
                              isLessonDay ? styles.calendarDayLesson : '',
                            ].filter(Boolean).join(' ')}
                            onClick={() => {
                              setSelectedCalendarDate(dayNum)
                              addToast('success', `May ${dayNum}, 2026 sana tanlandi!`)
                            }}
                          >
                            <span>{dayNum}</span>
                            {isLessonDay && <span className={styles.lessonDayDot} />}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Selected Date Teacher Card & status */}
                  <div className={styles.teacherAttendanceCard}>
                    <div className={styles.cardHeaderPurple}>Dars holati</div>
                    <div className={styles.teacherCardBody}>
                      <div className={styles.teacherAvatarRow}>
                        <div className={styles.teacherAvatar}>M</div>
                        <div className={styles.teacherInfoWrap}>
                          <h4 className={styles.teacherName}>Mohirbek</h4>
                          <span className={styles.teacherLessonDate}>Tanlangan sana: May {selectedCalendarDate}, 2026</span>
                        </div>
                      </div>
                      
                      <div className={styles.lessonStatusBadgeWrap}>
                        <span className={styles.statusLabel}>Holat:</span>
                        <span className={styles.notTaughtBadge}>O'tilmagan (Not Taught)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enter Attendance & Topic Section */}
                <div className={styles.attendanceEntrySection}>
                  <h3 className={styles.sectionHeading}>Davomat va Dars mavzusini kiritish</h3>
                  
                  <div className={styles.attendanceOptions}>
                    <label className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="attendanceOption"
                        value="curriculum"
                        checked={attendanceOption === 'curriculum'}
                        onChange={(e) => setAttendanceOption(e.target.value)}
                        className={styles.radioInput}
                      />
                      <span>O'quv rejasiga muvofiq (By Curriculum)</span>
                    </label>
                    <label className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="attendanceOption"
                        value="other"
                        checked={attendanceOption === 'other'}
                        onChange={(e) => setAttendanceOption(e.target.value)}
                        className={styles.radioInput}
                      />
                      <span>Boshqa mavzu (Other)</span>
                    </label>
                  </div>

                  {/* Form fields */}
                  <div className={styles.attendanceFormGrid}>
                    <div className={styles.drawerField}>
                      <label className={styles.drawerLabel}>Dars mavzusi</label>
                      <input
                        type="text"
                        value={lessonTopicText}
                        onChange={(e) => setLessonTopicText(e.target.value)}
                        className={styles.drawerInput}
                        placeholder="Mavzuni kiriting"
                      />
                    </div>
                    <div className={styles.drawerField}>
                      <label className={styles.drawerLabel}>Qo'shimcha izohlar</label>
                      <input
                        type="text"
                        value={lessonNotesText}
                        onChange={(e) => setLessonNotesText(e.target.value)}
                        className={styles.drawerInput}
                        placeholder="Izohlarni yozing"
                      />
                    </div>
                  </div>

                  {/* Student Attendance checklists table */}
                  <div className={styles.attendanceStudentsTableWrap}>
                    <h4 className={styles.studentsListHeading}>Talabalar Ro'yxati davomati</h4>
                    <div className={styles.attendanceStudentsList}>
                      {attendanceStudents.map((s) => (
                        <div key={s.id} className={styles.studentAttendanceRow}>
                          <span className={styles.studentNameVal}>{s.name}</span>
                          
                          {/* Present/Absent/Late toggle buttons */}
                          <div className={styles.attendanceBtnGroup}>
                            <button
                              type="button"
                              className={`${styles.attendanceStatusBtn} ${styles.presentBtn} ${s.status === 'present' ? styles.presentActive : ''}`}
                              onClick={() => handleStudentAttendanceChange(s.id, s.name, 'present')}
                            >
                              Keldi
                            </button>
                            <button
                              type="button"
                              className={`${styles.attendanceStatusBtn} ${styles.absentBtn} ${s.status === 'absent' ? styles.absentActive : ''}`}
                              onClick={() => handleStudentAttendanceChange(s.id, s.name, 'absent')}
                            >
                              Kelmadi
                            </button>
                            <button
                              type="button"
                              className={`${styles.attendanceStatusBtn} ${styles.lateBtn} ${s.status === 'late' ? styles.lateActive : ''}`}
                              onClick={() => handleStudentAttendanceChange(s.id, s.name, 'late')}
                            >
                              Kechikdi
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Attendance Save Actions */}
                  <div className={styles.attendanceFormActions}>
                    <button className={styles.secondaryBtn} onClick={() => addToast('warning', "O'zgarishlar bekor qilindi.")}>Bekor qilish</button>
                    <button className={styles.primaryBtn} onClick={handleSaveAttendance}>Saqlash</button>
                    <button className={styles.primaryBtn} style={{ background: 'var(--indigo)' }} onClick={() => addToast('success', "Davomat saqlandi va keyingi darsga o'tildi.")}>Saqlash va davom etish</button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ── TOAST NOTIFICATIONS FLOATER ── */}
      <div className={styles.toastContainer}>
        {toasts.map((toast) => (
          <ToastNotification
            key={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  )
}
