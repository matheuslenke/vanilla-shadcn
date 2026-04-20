import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
})

export const group = style({
  display: 'flex',
  height: '2.25rem',
  width: '100%',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.input}`,
  backgroundColor: vars.color.background,
  overflow: 'hidden',
  selectors: {
    '&:focus-within': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
  },
})

export const input = style({
  flex: 1,
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  fontSize: '0.875rem',
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  color: vars.color.foreground,
  selectors: {
    '&::placeholder': { color: vars.color.mutedForeground },
    '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  },
})

export const button = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2rem',
  height: '100%',
  flexShrink: 0,
  border: 'none',
  borderLeft: `1px solid ${vars.color.input}`,
  backgroundColor: 'transparent',
  color: vars.color.foreground,
  cursor: 'pointer',
  transition: 'background 0.1s ease',
  selectors: {
    '&:hover': { backgroundColor: vars.color.muted },
    '&:disabled': { opacity: 0.5, cursor: 'not-allowed', pointerEvents: 'none' },
    '&:first-of-type': {
      borderLeft: 'none',
      borderRight: `1px solid ${vars.color.input}`,
    },
  },
})
