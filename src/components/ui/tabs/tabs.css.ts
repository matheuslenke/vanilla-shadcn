import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
})

export const list = style({
  display: 'inline-flex',
  height: '2.5rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: vars.radius,
  backgroundColor: vars.color.muted,
  color: vars.color.mutedForeground,
  padding: '0.25rem',
  gap: '0.25rem',
})

export const trigger = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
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
  transition: 'background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&:disabled': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
    '&[data-selected]': {
      backgroundColor: vars.color.background,
      color: vars.color.foreground,
      boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
    },
  },
})

export const content = style({
  marginTop: '0.5rem',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
  },
})
