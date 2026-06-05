// ─── Management Navigation Config ────────────────────────────────────────────
// Single source of truth consumed by:
//   • Sidebar.jsx       (renders submenu items)
//   • AppRouter.jsx     (registers routes)
//   • Each page's breadcrumb
//
// Adding a new management section = add one entry here. Nothing else changes.

import {
  IconCourses,
  IconRooms,
  IconBranch,
  IconEmployees,
  IconReasons,
  IconRoles,
  IconCoin,
  IconMessage,
  IconFAQ,
  IconAudit,
} from '../components/ui/Icons'

/**
 * @typedef {Object} ManagementNavItem
 * @property {string}   key      – unique key, matches route segment
 * @property {string}   label    – display text (Uzbek)
 * @property {string}   path     – full route path
 * @property {Function} Icon     – icon component
 * @property {string}   pageTitle  – <h1> on the page
 */

/** @type {ManagementNavItem[]} */
export const MANAGEMENT_NAV = [
  {
    key:       'courses',
    label:     'Kurslar',
    path:      '/management/courses',
    Icon:      IconCourses,
    pageTitle: 'Kurslar',
  },
  {
    key:       'rooms',
    label:     'Xonalar',
    path:      '/management/rooms',
    Icon:      IconRooms,
    pageTitle: 'Xonalar',
  },
  {
    key:       'branches',
    label:     'Filial',
    path:      '/management/branches',
    Icon:      IconBranch,
    pageTitle: 'Filiallar',
  },
  {
    key:       'employees',
    label:     'Hodimlar',
    path:      '/management/employees',
    Icon:      IconEmployees,
    pageTitle: 'Hodimlar',
  },
  {
    key:       'reasons',
    label:     'Sabablar',
    path:      '/management/reasons',
    Icon:      IconReasons,
    pageTitle: 'Sabablar',
  },
  {
    key:       'roles',
    label:     'Rollar',
    path:      '/management/roles',
    Icon:      IconRoles,
    pageTitle: 'Rollar',
  },
  {
    key:       'coin',
    label:     'Coin',
    path:      '/management/coin',
    Icon:      IconCoin,
    pageTitle: 'Coin',
  },
  {
    key:       'messages',
    label:     'Xabar yuborish',
    path:      '/management/messages',
    Icon:      IconMessage,
    pageTitle: 'Xabar yuborish',
  },
  {
    key:       'faq',
    label:     'FAQ',
    path:      '/management/faq',
    Icon:      IconFAQ,
    pageTitle: 'FAQ',
  },
  {
    key:       'audit',
    label:     'Tekshiruv',
    path:      '/management/audit',
    Icon:      IconAudit,
    pageTitle: 'Tekshiruv',
  },
]

/** The parent path prefix – used for `startsWith` active detection */
export const MANAGEMENT_BASE = '/management'
