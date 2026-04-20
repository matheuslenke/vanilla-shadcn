import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  height: '100%',
  width: '100%',
  flexDirection: 'column',
  overflow: 'hidden',
  borderRadius: vars.radius,
  backgroundColor: vars.color.popover,
  color: vars.color.popoverForeground,
})

export const input = style({
  display: 'flex',
  height: '2.75rem',
  width: '100%',
  borderRadius: vars.radius,
  backgroundColor: 'transparent',
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  fontSize: '0.875rem',
  border: 'none',
  outline: 'none',
  color: vars.color.foreground,
  selectors: {
    '&::placeholder': { color: vars.color.mutedForeground },
    '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  },
})

export const inputWrapper = style({
  display: 'flex',
  alignItems: 'center',
  borderBottom: `1px solid ${vars.color.border}`,
  paddingLeft: '0.75rem',
  gap: '0.5rem',
})

export const list = style({
  maxHeight: '20rem',
  overflowX: 'hidden',
  overflowY: 'auto',
})

export const empty = style({
  paddingTop: '1.5rem',
  paddingBottom: '1.5rem',
  textAlign: 'center',
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})

export const group = style({
  overflow: 'hidden',
  padding: '0.25rem',
})

export const groupLabel = style({
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.75rem',
  fontWeight: 600,
  color: vars.color.mutedForeground,
})

export const separator = style({
  marginLeft: '-0.25rem',
  marginRight: '-0.25rem',
  height: '1px',
  backgroundColor: vars.color.border,
})

export const item = style({
  position: 'relative',
  display: 'flex',
  cursor: 'pointer',
  userSelect: 'none',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: `calc(${vars.radius} - 2px)`,
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.875rem',
  outline: 'none',
  border: 'none',
  backgroundColor: 'transparent',
  width: '100%',
  color: vars.color.popoverForeground,
  transition: 'background 0.1s ease',
  selectors: {
    '&:hover, &[data-highlighted]': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
})

export const shortcut = style({
  marginLeft: 'auto',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  opacity: 0.6,
})
