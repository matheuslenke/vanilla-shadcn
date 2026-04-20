import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut } from '@/styles/keyframes.css'

export const root = style({
  display: 'inline-flex',
  flexDirection: 'column',
  gap: '0.25rem',
  position: 'relative',
})

export const trigger = style({
  display: 'inline-flex',
  height: '2.25rem',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.input}`,
  backgroundColor: vars.color.background,
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  fontSize: '0.875rem',
  cursor: 'pointer',
  selectors: {
    '&:focus': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&[data-disabled]': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})

export const popup = style({
  zIndex: 50,
  minWidth: '12rem',
  overflow: 'hidden',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.popover,
  color: vars.color.popoverForeground,
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.1s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.1s ease` },
  },
})

export const inputWrapper = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderBottom: `1px solid ${vars.color.border}`,
  padding: '0.5rem 0.75rem',
})

export const input = style({
  flex: 1,
  fontSize: '0.875rem',
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  color: vars.color.foreground,
  selectors: {
    '&::placeholder': { color: vars.color.mutedForeground },
  },
})

export const list = style({
  maxHeight: '15rem',
  overflowY: 'auto',
  padding: '0.25rem',
})

export const item = style({
  display: 'flex',
  cursor: 'pointer',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: `calc(${vars.radius} - 2px)`,
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.875rem',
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
    '&[data-selected]': {
      fontWeight: 600,
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
})

export const empty = style({
  paddingTop: '1.5rem',
  paddingBottom: '1.5rem',
  textAlign: 'center',
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})
