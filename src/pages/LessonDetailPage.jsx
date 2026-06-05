import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ToastNotification from '../components/ui/ToastNotification'
import styles from './LessonDetailPage.module.css'

// ── Mock Initial Data ─────────────────────────────────────────────────────────
const MOCK_LESSONS_INFO = {
  1: { topic: 'HTML Basics', date: '02.05.2026', group: 'Bootcamp Full Stack N26', status: 'Active' },
  2: { topic: 'Introduction to CSS', date: '05.05.2026', group: 'Bootcamp Full Stack N26', status: 'Active' },
  3: { topic: 'Node.js Basics', date: '12.05.2026', group: 'Bootcamp Full Stack N26', status: 'Active' },
  4: { topic: 'Express.js Routing', date: '16.05.2026', group: 'Bootcamp Full Stack N26', status: 'Active' },
  5: { topic: 'Database Models & SQL', date: '19.05.2026', group: 'Bootcamp Full Stack N26', status: 'Active' },
}

const INITIAL_HOMEWORKS = [
  {
    id: 1,
    studentName: 'Ali Valiyev',
    submissionDate: '03.05.2026 14:32',
    assignmentTitle: 'HTML Form Task',
    status: 'Submitted',
    score: 95,
    comment: 'Juda chiroyli shakllar va to\'g\'ri attributlar ishlatilgan. Rahmat!',
    code: `<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <title>Ro'yxatdan o'tish formasi</title>
</head>
<body>
    <form action="/save" method="POST">
        <label for="name">Ismingiz:</label>
        <input type="text" id="name" name="username" required>
        
        <label for="email">Email:</label>
        <input type="email" id="email" name="useremail" required>
        
        <button type="submit">Jo'natish</button>
    </form>
</body>
</html>`,
    files: ['index.html', 'readme.md'],
    screenshotText: 'Ro\'yxatdan o\'tish sahifasi interfeysi (Chiroyli oq fonli forma)'
  },
  {
    id: 2,
    studentName: 'Nodir Karimov',
    submissionDate: '03.05.2026 18:10',
    assignmentTitle: 'HTML Form Task',
    status: 'Submitted',
    score: 88,
    comment: 'Yaxshi bajarilgan, lekin CSS bo\'limiga ko\'proq e\'tibor qaratishingiz kerak edi.',
    code: `<!DOCTYPE html>
<html>
<body>
    <h2>Biz bilan bog'lanish</h2>
    <form>
        <input type="text" placeholder="F.I.O" required>
        <input type="tel" placeholder="Telefon raqam">
        <textarea placeholder="Xabaringiz..."></textarea>
        <input type="submit" value="Yuborish">
    </form>
</body>
</html>`,
    files: ['contact.html'],
    screenshotText: 'Contact Us page layout mockup'
  },
  {
    id: 3,
    studentName: 'Bekzod Tursunov',
    submissionDate: '—',
    assignmentTitle: 'HTML Form Task',
    status: 'Pending',
    score: null,
    comment: '',
    code: '',
    files: [],
    screenshotText: ''
  },
  {
    id: 4,
    studentName: 'Aziza Xasanova',
    submissionDate: '04.05.2026 21:05',
    assignmentTitle: 'HTML Form Task',
    status: 'Late',
    score: 65,
    comment: 'Topshiriq 1 kun kechikib yuklandi. Kod qismlarida ba\'zi xatoliklar mavjud.',
    code: `<html>
<body>
    <h1>HTML Elementlar</h1>
    <div>
        <p>Oddiy matn qatori</p>
    </div>
</body>
</html>`,
    files: ['index.html'],
    screenshotText: 'Basic HTML Structure View'
  }
]

const MOCK_MATERIALS = [
  { id: 1, type: 'pdf', title: 'HTML Basics Lecture Presentation.pdf', size: '4.2 MB', url: '#' },
  { id: 2, type: 'zip', title: 'Lecture 1 Sample Source Code.zip', size: '1.8 MB', url: '#' },
  { id: 3, type: 'link', title: 'HTML Standard Documentation (w3.org)', size: 'Tashqi havola', url: 'https://www.w3.org' },
]

const MOCK_ATTENDANCE = [
  { id: 1, studentName: 'Ali Valiyev', status: 'present' },
  { id: 2, studentName: 'Nodir Karimov', status: 'present' },
  { id: 3, studentName: 'Bekzod Tursunov', status: 'absent' },
  { id: 4, studentName: 'Aziza Xasanova', status: 'late' },
  { id: 5, studentName: 'Salim Qodirov', status: 'present' },
]

export default function LessonDetailPage() {
  const { lessonId } = useParams()
  const navigate = useNavigate()

  // Load lesson info, fallback if invalid ID
  const lessonInfo = useMemo(() => {
    return MOCK_LESSONS_INFO[lessonId] || { topic: 'HTML Basics', date: '02.05.2026', group: 'Bootcamp Full Stack N26', status: 'Active' }
  }, [lessonId])

  // States
  const [activeTab, setActiveTab] = useState('homework') // 'homework', 'materials', 'attendance'
  const [homeworks, setHomeworks] = useState(INITIAL_HOMEWORKS)
  const [attendance, setAttendance] = useState(MOCK_ATTENDANCE)

  // Filters state
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [scoreFilter, setScoreFilter] = useState('ALL')

  // Review Drawer state
  const [selectedHomework, setSelectedHomework] = useState(null)
  const [reviewComment, setReviewComment] = useState('')
  const [reviewScore, setReviewScore] = useState('')
  const [reviewStatus, setReviewStatus] = useState('Submitted')

  // Add Assignment Modal state
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newDeadline, setNewDeadline] = useState('')
  const [newMaxScore, setNewMaxScore] = useState('100')
  const [newLinks, setNewLinks] = useState('')

  // Toast notifications
  const [toasts, setToasts] = useState([])

  const addToast = (type, message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, message }])
  }

  // Filtered Homeworks
  const filteredHomeworks = useMemo(() => {
    return homeworks.filter((hw) => {
      const matchesSearch = hw.studentName.toLowerCase().includes(searchTerm.toLowerCase())
      
      let matchesStatus = true
      if (statusFilter !== 'ALL') {
        matchesStatus = hw.status === statusFilter
      }

      let matchesScore = true
      if (scoreFilter !== 'ALL') {
        if (hw.score === null) {
          matchesScore = false
        } else if (scoreFilter === 'EXCELLENT') {
          matchesScore = hw.score >= 90
        } else if (scoreFilter === 'PASS') {
          matchesScore = hw.score >= 60 && hw.score < 90
        } else if (scoreFilter === 'LOW') {
          matchesScore = hw.score < 60
        }
      }

      return matchesSearch && matchesStatus && matchesScore
    })
  }, [homeworks, searchTerm, statusFilter, scoreFilter])

  // Handlers
  const handleReviewClick = (hw) => {
    setSelectedHomework(hw)
    setReviewComment(hw.comment || '')
    setReviewScore(hw.score !== null ? String(hw.score) : '')
    setReviewStatus(hw.status)
  }

  const handleSaveReview = (e) => {
    e.preventDefault()
    if (!selectedHomework) return

    const parsedScore = reviewScore === '' ? null : Number(reviewScore)
    if (parsedScore !== null && (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100)) {
      addToast('error', 'Ball 0 va 100 oralig\'ida bo\'lishi kerak!')
      return
    }

    setHomeworks((prev) =>
      prev.map((hw) => {
        if (hw.id === selectedHomework.id) {
          return {
            ...hw,
            score: parsedScore,
            comment: reviewComment,
            status: reviewStatus,
          }
        }
        return hw
      })
    )

    addToast('success', `"${selectedHomework.studentName}" baholash natijalari muvaffaqiyatli saqlandi.`)
    setSelectedHomework(null)
  }

  const handleAddAssignment = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) {
      addToast('error', 'Vazifa sarlavhasi to\'ldirilishi shart!')
      return
    }

    // Add a pending entry for each student for this new assignment
    setHomeworks((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        studentName: 'Yangi Talaba (Sana test)',
        submissionDate: '—',
        assignmentTitle: newTitle,
        status: 'Pending',
        score: null,
        comment: '',
        code: '',
        files: [],
        screenshotText: ''
      }
    ])

    addToast('success', `"${newTitle}" mavzusidagi yangi vazifa muvaffaqiyatli chop etildi!`)
    setIsAddAssignmentOpen(false)
    setNewTitle('')
    setNewDesc('')
    setNewDeadline('')
    setNewMaxScore('100')
    setNewLinks('')
  }

  const handleAttendanceToggle = (id, nextStatus) => {
    setAttendance((prev) =>
      prev.map((att) => {
        if (att.id === id) {
          addToast('success', `"${att.studentName}" davomati o'zgartirildi: ${nextStatus === 'present' ? 'Keldi' : nextStatus === 'absent' ? 'Kelmadi' : 'Kechikdi'}`)
          return { ...att, status: nextStatus }
        }
        return att
      })
    )
  }

  const handleExport = () => {
    addToast('success', 'Uy vazifalari ro\'yxati Excel formatida yuklab olinmoqda...')
  }

  const handleStatsClick = () => {
    addToast('info', 'Ushbu dars bo\'yicha o\'zlashtirish: 73%. Jami topshirilgan: 3/4.')
  }

  return (
    <div className={styles.page}>
      {/* ── Page Header ── */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button
            className={styles.backBtn}
            onClick={() => navigate('/classes')}
            title="Guruhga qaytish"
            aria-label="Orqaga"
          >
            ←
          </button>
          <div className={styles.headerInfo}>
            <div className={styles.titleRow}>
              <h1 className={styles.title}>{lessonInfo.topic}</h1>
              <span className={styles.statusBadge}>{lessonInfo.status}</span>
            </div>
            <p className={styles.subtitle}>
              Guruh: <strong className={styles.subtextDark}>{lessonInfo.group}</strong> &bull; Sana: <strong className={styles.subtextDark}>{lessonInfo.date}</strong>
            </p>
          </div>
        </div>

        <button className={styles.secondaryBtn} onClick={handleStatsClick}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}>
            <path d="M18 20V10M12 20V4M6 20v-6"></path>
          </svg>
          Statistika
        </button>
      </header>

      {/* ── Tabs Navigation ── */}
      <div className={styles.tabList} role="tablist">
        <button
          className={`${styles.tabBtn} ${activeTab === 'homework' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('homework')}
          role="tab"
          aria-selected={activeTab === 'homework'}
        >
          Homework Review
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'materials' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('materials')}
          role="tab"
          aria-selected={activeTab === 'materials'}
        >
          Lesson Materials
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'attendance' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('attendance')}
          role="tab"
          aria-selected={activeTab === 'attendance'}
        >
          Attendance
        </button>
      </div>

      {/* ── Tab Content Area ── */}
      <div className={styles.tabContent}>
        
        {/* TAB 1: HOMEWORK REVIEW */}
        {activeTab === 'homework' && (
          <div className={styles.tabPane}>
            {/* Top Control Bar */}
            <div className={styles.actionBar}>
              <div className={styles.searchFilterGroup}>
                <div className={styles.searchWrapper}>
                  <input
                    type="search"
                    placeholder="Talaba ismini qidirish..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={styles.searchInput}
                  />
                </div>
                
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className={styles.selectFilter}
                >
                  <option value="ALL">Barcha holatlar</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Pending">Pending</option>
                  <option value="Late">Late</option>
                </select>

                <select
                  value={scoreFilter}
                  onChange={(e) => setScoreFilter(e.target.value)}
                  className={styles.selectFilter}
                >
                  <option value="ALL">Barcha ballar</option>
                  <option value="EXCELLENT">A'lo (90+)</option>
                  <option value="PASS">O'tgan (60-90)</option>
                  <option value="LOW">Kam (&lt;60)</option>
                </select>
              </div>

              <div className={styles.actionButtonGroup}>
                <button className={styles.secondaryBtn} onClick={handleExport}>
                  Export CSV
                </button>
                <button className={styles.primaryBtn} onClick={() => setIsAddAssignmentOpen(true)}>
                  + Vazifa qo'shish
                </button>
              </div>
            </div>

            {/* Students Table */}
            <div className={styles.tableCard}>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Talaba</th>
                      <th>Topshirgan Sana</th>
                      <th>Vazifa sarlavhasi</th>
                      <th>Holati</th>
                      <th>Ball</th>
                      <th style={{ width: '100px', textAlign: 'center' }}>Tekshiruv</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHomeworks.map((hw) => (
                      <tr key={hw.id}>
                        <td className={styles.studentNameCell}>{hw.studentName}</td>
                        <td className={styles.mutedText}>{hw.submissionDate}</td>
                        <td>{hw.assignmentTitle}</td>
                        <td>
                          <span className={[
                            styles.badge,
                            hw.status === 'Submitted' ? styles.badgeSubmitted :
                            hw.status === 'Late' ? styles.badgeLate : styles.badgePending
                          ].join(' ')}>
                            {hw.status}
                          </span>
                        </td>
                        <td className={styles.scoreText}>
                          {hw.score !== null ? `${hw.score} / 100` : '—'}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <button
                            className={styles.reviewBtn}
                            onClick={() => handleReviewClick(hw)}
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredHomeworks.length === 0 && (
                      <tr>
                        <td colSpan="6" className={styles.noData}>
                          Mos keladigan uy vazifalari topilmadi.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LESSON MATERIALS */}
        {activeTab === 'materials' && (
          <div className={styles.tabPane}>
            <div className={styles.materialsCardGrid}>
              {MOCK_MATERIALS.map((mat) => (
                <div key={mat.id} className={styles.materialCard}>
                  <div className={styles.materialIconArea}>
                    {mat.type === 'pdf' ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="9" y1="15" x2="15" y2="15" />
                      </svg>
                    ) : mat.type === 'zip' ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="12" y1="12" x2="12" y2="18" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                    )}
                  </div>
                  <div className={styles.materialInfo}>
                    <h3 className={styles.materialTitle}>{mat.title}</h3>
                    <p className={styles.materialSize}>{mat.size}</p>
                  </div>
                  <a
                    href={mat.url}
                    onClick={(e) => { e.preventDefault(); addToast('success', `"${mat.title}" fayli muvaffaqiyatli yuklab olindi!`) }}
                    className={styles.materialDownloadBtn}
                  >
                    Yuklab olish
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ATTENDANCE */}
        {activeTab === 'attendance' && (
          <div className={styles.tabPane}>
            <div className={styles.attendanceTableCard}>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Talaba ismi</th>
                      <th style={{ width: '320px', textAlign: 'center' }}>Davomat statusi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map((att) => (
                      <tr key={att.id}>
                        <td className={styles.studentNameCell}>{att.studentName}</td>
                        <td style={{ textAlign: 'center' }}>
                          <div className={styles.attendanceBtnGroup}>
                            <button
                              className={`${styles.attBtn} ${styles.attPresent} ${att.status === 'present' ? styles.attPresentActive : ''}`}
                              onClick={() => handleAttendanceToggle(att.id, 'present')}
                            >
                              Keldi
                            </button>
                            <button
                              className={`${styles.attBtn} ${styles.attAbsent} ${att.status === 'absent' ? styles.attAbsentActive : ''}`}
                              onClick={() => handleAttendanceToggle(att.id, 'absent')}
                            >
                              Kelmadi
                            </button>
                            <button
                              className={`${styles.attBtn} ${styles.attLate} ${att.status === 'late' ? styles.attLateActive : ''}`}
                              onClick={() => handleAttendanceToggle(att.id, 'late')}
                            >
                              Kechikdi
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ── REVIEW SLIDE-OUT DRAWER ── */}
      {selectedHomework && (
        <div className={styles.drawerBackdrop} onClick={() => setSelectedHomework(null)}>
          <div className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <div className={styles.drawerHeaderTitle}>
                <h2>Uy vazifasini tekshirish</h2>
                <p>Talaba yuborgan kod va screenshotni baholash paneli</p>
              </div>
              <button className={styles.drawerCloseBtn} onClick={() => setSelectedHomework(null)}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveReview} className={styles.drawerForm}>
              <div className={styles.drawerContentScroll}>
                {/* Student Info */}
                <div className={styles.reviewSectionCard}>
                  <h3 className={styles.sectionTitle}>Talaba ma'lumotlari</h3>
                  <div className={styles.infoGrid}>
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Ism-Familiya:</span>
                      <strong className={styles.infoValue}>{selectedHomework.studentName}</strong>
                    </div>
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Guruh:</span>
                      <span className={styles.infoValue}>{lessonInfo.group}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Yuborilgan vaqt:</span>
                      <span className={styles.infoValue}>{selectedHomework.submissionDate}</span>
                    </div>
                  </div>
                </div>

                {/* Submitted Content (Visible if Submitted/Late) */}
                {selectedHomework.status !== 'Pending' ? (
                  <>
                    {/* Code preview area */}
                    <div className={styles.reviewSectionCard}>
                      <h3 className={styles.sectionTitle}>Yuborilgan kod ko'rinishi</h3>
                      <div className={styles.codeContainer}>
                        <pre className={styles.preCode}>
                          <code>{selectedHomework.code}</code>
                        </pre>
                      </div>
                    </div>

                    {/* Screenshot Preview */}
                    <div className={styles.reviewSectionCard}>
                      <h3 className={styles.sectionTitle}>Screenshot ko'rinishi</h3>
                      <div className={styles.screenshotMock}>
                        <div className={styles.mockBrowserBar}>
                          <span className={styles.mockDotRed} />
                          <span className={styles.mockDotYellow} />
                          <span className={styles.mockDotGreen} />
                          <span className={styles.mockAddressBar}>localhost:3000/index.html</span>
                        </div>
                        <div className={styles.mockScreenshotBody}>
                          <p className={styles.screenshotBodyText}>{selectedHomework.screenshotText}</p>
                          <div className={styles.mockFormCard}>
                            <div className={styles.mockFormLine} />
                            <div className={styles.mockFormLineShort} />
                            <div className={styles.mockFormButton} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Attached files section */}
                    <div className={styles.reviewSectionCard}>
                      <h3 className={styles.sectionTitle}>Biriktirilgan fayllar</h3>
                      <div className={styles.attachedFilesList}>
                        {selectedHomework.files.map((file, idx) => (
                          <div key={idx} className={styles.attachedFileRow}>
                            <span>📄 {file}</span>
                            <button
                              type="button"
                              className={styles.fileDownloadLink}
                              onClick={() => addToast('success', `"${file}" yuklab olindi!`)}
                            >
                              Yuklab olish
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={styles.reviewSectionCard}>
                    <p className={styles.emptyStateText}>Talaba hali topshiriqni yuklamagan (Pending).</p>
                  </div>
                )}

                {/* Teacher Feedback Section */}
                <div className={styles.reviewSectionCard}>
                  <h3 className={styles.sectionTitle}>O'qituvchi taqrizi va baholash</h3>
                  <div className={styles.feedbackForm}>
                    <div className={styles.formField}>
                      <label className={styles.fieldLabel}>Baho (0 - 100 oralig'ida)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={reviewScore}
                        onChange={(e) => setReviewScore(e.target.value)}
                        placeholder="Masalan: 95"
                        className={styles.inputScore}
                      />
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.fieldLabel}>Izoh / Fikr-mulohaza</label>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Vazifa bo'yicha fikringizni yozing..."
                        className={styles.commentTextarea}
                        rows="4"
                      />
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.fieldLabel}>Tekshiruv holati</label>
                      <div className={styles.statusSelectRadio}>
                        <label className={styles.radioLabel}>
                          <input
                            type="radio"
                            name="review_status"
                            value="Submitted"
                            checked={reviewStatus === 'Submitted'}
                            onChange={(e) => setReviewStatus(e.target.value)}
                          />
                          Topshirilgan (Submitted)
                        </label>
                        <label className={styles.radioLabel}>
                          <input
                            type="radio"
                            name="review_status"
                            value="Late"
                            checked={reviewStatus === 'Late'}
                            onChange={(e) => setReviewStatus(e.target.value)}
                          />
                          Kechikkan (Late)
                        </label>
                        <label className={styles.radioLabel}>
                          <input
                            type="radio"
                            name="review_status"
                            value="Pending"
                            checked={reviewStatus === 'Pending'}
                            onChange={(e) => setReviewStatus(e.target.value)}
                          />
                          Kutilmoqda (Pending)
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={styles.drawerFooter}>
                <button
                  type="button"
                  className={styles.revisionBtn}
                  onClick={() => {
                    setReviewStatus('Pending')
                    addToast('warning', 'Vazifa qayta ko\'rish uchun yuborildi.')
                  }}
                >
                  Qayta ko'rish (Revision)
                </button>
                <button
                  type="button"
                  className={styles.approveBtn}
                  onClick={() => {
                    setReviewScore('100')
                    setReviewStatus('Submitted')
                    addToast('success', 'Vazifa 100 ball bilan tasdiqlandi.')
                  }}
                >
                  Tasdiqlash (Approve)
                </button>
                <button type="submit" className={styles.saveBtn}>
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── ADD ASSIGNMENT MODAL ── */}
      {isAddAssignmentOpen && (
        <div className={styles.modalBackdrop} onClick={() => setIsAddAssignmentOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Yangi Vazifa Yaratish</h2>
              <button className={styles.modalCloseBtn} onClick={() => setIsAddAssignmentOpen(false)}>
                &times;
              </button>
            </div>
            
            <form onSubmit={handleAddAssignment} className={styles.modalForm}>
              <div className={styles.formField}>
                <label className={styles.fieldLabel}>Topshiriq sarlavhasi <span className={styles.required}>*</span></label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Masalan: HTML Form elements layout"
                  className={styles.modalInput}
                />
              </div>

              <div className={styles.formField}>
                <label className={styles.fieldLabel}>Vazifa tavsifi (Batafsil ko'rsatmalar)</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Topshiriq shartlarini yozing..."
                  className={styles.modalTextarea}
                  rows="4"
                />
              </div>

              <div className={styles.gridFields}>
                <div className={styles.formField}>
                  <label className={styles.fieldLabel}>Deadline (Tugash muddati)</label>
                  <input
                    type="datetime-local"
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className={styles.modalInput}
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.fieldLabel}>Maksimal ball</label>
                  <input
                    type="number"
                    value={newMaxScore}
                    onChange={(e) => setNewMaxScore(e.target.value)}
                    className={styles.modalInput}
                  />
                </div>
              </div>

              <div className={styles.formField}>
                <label className={styles.fieldLabel}>Fayl biriktirish (Materiallar/Shablonlar)</label>
                <div className={styles.dragDropZone} onClick={() => addToast('info', 'Fayl tanlash oynasi ochildi.')}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.uploadIcon}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>Fayllarni sudrab yuklang yoki bosing</span>
                  <span className={styles.uploadLimit}>Maksimal hajm: 20 MB</span>
                </div>
              </div>

              <div className={styles.formField}>
                <label className={styles.fieldLabel}>Foydali havola (Resource links)</label>
                <input
                  type="url"
                  value={newLinks}
                  onChange={(e) => setNewLinks(e.target.value)}
                  placeholder="https://example.com"
                  className={styles.modalInput}
                />
              </div>

              <div className={styles.modalFooter}>
                <button type="button" className={styles.modalCancelBtn} onClick={() => setIsAddAssignmentOpen(false)}>
                  Bekor qilish
                </button>
                <button type="submit" className={styles.modalSubmitBtn}>
                  Nashr etish (Publish)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── TOAST NOTIFICATIONS FLOATER ── */}
      <div className={styles.toastFloat}>
        {toasts.map((toast) => (
          <ToastNotification
            key={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
          />
        ))}
      </div>
    </div>
  )
}
