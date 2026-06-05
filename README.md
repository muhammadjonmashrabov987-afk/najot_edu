# Antigravity — Najot Edu LMS

A pixel-perfect React + Vite implementation of the Najot Edu Learning Management System.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# Open http://localhost:3000
```

## 🔐 Login Credentials (from API spec)
```
Phone:    975661099
Password: Benazir99!
```

## 📁 Folder Structure

```
src/
├── api/
│   ├── client.js          # Axios instance with interceptors
│   └── authApi.js         # Auth endpoint calls
├── assets/                # Static assets (images, fonts)
├── components/
│   ├── ui/
│   │   ├── Button.jsx     # Reusable button with variants
│   │   ├── Input.jsx      # Reusable input with validation
│   │   └── Icons.jsx      # All SVG icons as components
│   ├── layout/
│   │   ├── Sidebar.jsx    # Collapsible navigation sidebar
│   │   ├── Navbar.jsx     # Top bar with search/lang/avatar
│   │   └── DashboardLayout.jsx  # Shell layout (Sidebar + Navbar + Outlet)
│   └── dashboard/
│       ├── StatCard.jsx   # Animated stats card
│       └── DarsJadvali.jsx # Collapsible schedule table
├── context/
│   └── AuthContext.jsx    # Global auth state + login/logout
├── hooks/
│   └── useAuth.js         # useAuth hook re-export
├── pages/
│   ├── LoginPage.jsx      # /login — two-column login
│   ├── DashboardPage.jsx  # / — main dashboard
│   ├── TeachersPage.jsx   # /teachers
│   ├── ClassesPage.jsx    # /classes
│   ├── StudentsPage.jsx   # /students
│   ├── GiftsPage.jsx      # /gifts
│   ├── ManagePage.jsx     # /manage
│   ├── SupportPage.jsx    # /support
│   └── NotFoundPage.jsx   # 404
├── routes/
│   ├── AppRouter.jsx      # All routes defined here
│   └── ProtectedRoute.jsx # Redirects unauthenticated users
└── utils/
    ├── tokens.js          # Design tokens (colours, sizes)
    └── storage.js         # localStorage helpers
```

## 🔑 Auth Flow

1. User visits `/` → `ProtectedRoute` checks token in `localStorage`
2. No token → redirect to `/login`
3. Submit form → POST `/api/v1/auth/login`
4. On success → token + user saved to `localStorage`, redirect to `/`
5. Already authenticated → `/login` redirects to `/`
6. Logout → clears `localStorage`, redirects to `/login`
7. 401 response → Axios interceptor auto-clears session

## 🎨 Design System

- **Navy:** `#1B2B6B` (primary brand, login panel)
- **Pink:** `#E91E8C` (accents, active states, icons)
- **All tokens** in `src/utils/tokens.js` and `src/index.css` (CSS variables)

## 🛠 Tech Stack

| Tool            | Version  | Purpose                    |
|-----------------|----------|----------------------------|
| React           | 18       | UI library                 |
| Vite            | 5        | Build tool & dev server    |
| React Router    | 6        | Client-side routing        |
| Axios           | 1.7      | HTTP client with interceptors |
| CSS Modules     | —        | Scoped, zero-runtime styles |

## 📡 API

Base URL: `https://najot-edu.softwareengineer.uz`

| Method | Endpoint               | Description  |
|--------|------------------------|--------------|
| POST   | `/api/v1/auth/login`   | Login        |

## 📱 Responsive

- **Desktop (>768px):** Full two-column login, collapsible sidebar
- **Tablet (768px):** Sidebar collapses to icon-only
- **Mobile (<768px):** Login hides illustration, sidebar becomes drawer overlay
