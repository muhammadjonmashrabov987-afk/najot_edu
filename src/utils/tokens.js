// ─── Design Tokens ────────────────────────────────────────────────────────────
// Single source of truth for all colours, sizes, and spacing used in components.
// These mirror the CSS variables in index.css for use in inline styles when needed.

export const COLORS = {
  primary:     '#7c3aed',
  primaryHover:'#6d28d9',
  primaryLight:'#f5f3ff',
  indigo:      '#6366f1',
  indigoHover: '#4f46e5',
  gold:        '#f59e0b',
  goldBg:      '#fffbeb',

  navy:        '#1B2B6B',
  navyDark:    '#0e1a45',
  navyLight:   '#2a3d8a',
  pink:        '#E91E8C',
  pinkHover:   '#d01880',
  pinkBg:      '#fff0f7',
  pinkBorder:  '#fbc8e4',

  white:       '#ffffff',
  bg:          '#f4f6fb',
  bgAlt:       '#eef1f8',
  text:        '#1a1a2e',
  textMuted:   '#8b8fa8',
  textLight:   '#b0b4c8',
  border:      '#e8eaf0',
  borderDark:  '#d4d8e8',

  success:     '#22c55e',
  warning:     '#f59e0b',
  warningBg:   '#fffbeb',
  warningBorder:'#fde68a',
  red:         '#ef4444',
  redBg:       '#fff5f5',
  redBorder:   '#fecaca',

  cardBg:      '#ffffff',
  inputBg:     '#f8f9fc',
}

export const LAYOUT = {
  sidebarW:     220,
  sidebarMini:  64,
  navbarH:      62,
}

export const RADII = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
}

export const SHADOWS = {
  sm: '0 1px 4px rgba(0,0,0,0.07)',
  md: '0 4px 16px rgba(0,0,0,0.10)',
  lg: '0 8px 32px rgba(0,0,0,0.12)',
  pink: '0 4px 18px rgba(233,30,140,0.18)',
  navy: '0 6px 24px rgba(27,43,107,0.28)',
}
