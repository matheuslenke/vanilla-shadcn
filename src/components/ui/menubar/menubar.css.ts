import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import * as dropdownStyles from '../dropdown-menu/dropdown-menu.css'

export { popup, item, label, separator, shortcut, indicator } from '../dropdown-menu/dropdown-menu.css'

export const root = style({
  display: 'flex',
  height: '2.5rem',
  alignItems: 'center',
  gap: '0.25rem',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
  padding: '0.25rem',
})

export const trigger = style({
  display: 'flex',
  alignItems: 'center',
  borderRadius: `calc(${vars.radius} - 2px)`,
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.color.foreground,
  transition: 'background 0.1s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
    '&:focus': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
      outline: 'none',
    },
    '&[data-popup-open]': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
  },
})

// Suppress unused import warning
void dropdownStyles
