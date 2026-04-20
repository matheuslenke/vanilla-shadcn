import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
})

export const content = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '0.25rem',
})

export const item = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '2.25rem',
  width: '2.25rem',
  borderRadius: vars.radius,
  fontSize: '0.875rem',
  border: 'none',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  color: vars.color.foreground,
  transition: 'background 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&[aria-current="page"]': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
      fontWeight: 600,
    },
    '&:disabled': {
      opacity: 0.5,
      pointerEvents: 'none',
    },
  },
})

export const ellipsis = style({
  display: 'flex',
  height: '2.25rem',
  width: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})
