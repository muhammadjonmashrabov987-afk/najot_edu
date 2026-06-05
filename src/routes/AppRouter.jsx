// ─── AppRouter ────────────────────────────────────────────────────────────────
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth }        from '../hooks/useAuth'
import ProtectedRoute     from './ProtectedRoute'
import DashboardLayout    from '../components/layout/DashboardLayout'

// Pages — top-level
import LoginPage      from '../pages/LoginPage'
import DashboardPage  from '../pages/DashboardPage'
import TeachersPage   from '../pages/TeachersPage'
import ClassesPage    from '../pages/ClassesPage'
import StudentsPage   from '../pages/StudentsPage'
import GiftsPage      from '../pages/GiftsPage'
import SupportPage    from '../pages/SupportPage'
import NotFoundPage   from '../pages/NotFoundPage'
import LessonDetailPage from '../pages/LessonDetailPage'

// Pages — /management/*
import CoursesPage    from '../pages/management/CoursesPage'
import RoomsPage      from '../pages/management/RoomsPage'
import BranchesPage   from '../pages/management/BranchesPage'
import EmployeesPage  from '../pages/management/EmployeesPage'
import ReasonsPage    from '../pages/management/ReasonsPage'
import RolesPage      from '../pages/management/RolesPage'
import CoinPage       from '../pages/management/CoinPage'
import MessagesPage   from '../pages/management/MessagesPage'
import FAQPage        from '../pages/management/FAQPage'
import AuditPage      from '../pages/management/AuditPage'

/** Redirects already-authenticated users away from /login */
function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/" replace /> : children
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public ── */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        {/* ── Protected shell (Sidebar + Navbar + Outlet) ── */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route index                   element={<DashboardPage />} />

          {/* Main sections */}
          <Route path="teachers"         element={<TeachersPage  />} />
          <Route path="classes"          element={<ClassesPage   />} />
          <Route path="classes/lessons/:lessonId" element={<LessonDetailPage />} />
          <Route path="students"         element={<StudentsPage  />} />
          <Route path="gifts"            element={<GiftsPage     />} />
          <Route path="support"          element={<SupportPage   />} />

          {/* Management sub-sections */}
          <Route path="management">
            {/* Default redirect: /management → /management/courses */}
            <Route index element={<Navigate to="courses" replace />} />
            <Route path="courses"   element={<CoursesPage   />} />
            <Route path="rooms"     element={<RoomsPage     />} />
            <Route path="branches"  element={<BranchesPage  />} />
            <Route path="employees" element={<EmployeesPage />} />
            <Route path="reasons"   element={<ReasonsPage   />} />
            <Route path="roles"     element={<RolesPage     />} />
            <Route path="coin"      element={<CoinPage      />} />
            <Route path="messages"  element={<MessagesPage  />} />
            <Route path="faq"       element={<FAQPage       />} />
            <Route path="audit"     element={<AuditPage     />} />
          </Route>

          {/* Legacy redirect — keep old /manage links working */}
          <Route path="manage" element={<Navigate to="/management/courses" replace />} />
        </Route>

        {/* ── 404 ── */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </BrowserRouter>
  )
}
