import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  selectors: {
    '&:has(:disabled)': {
      opacity: 0.5,
    },
  },
})

export const group = style({
  display: 'flex',
  alignItems: 'center',
})

export const slot = style({
  position: 'relative',
  display: 'flex',
  height: '2.25rem',
  width: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderTop: `1px solid ${vars.color.input}`,
  borderBottom: `1px solid ${vars.color.input}`,
  borderRight: `1px solid ${vars.color.input}`,
  fontSize: '0.875rem',
  transition: 'all 0.15s ease',
  selectors: {
    '&:first-child': {
      borderLeft: `1px solid ${vars.color.input}`,
      borderRadius: `${vars.radius} 0 0 ${vars.radius}`,
    },
    '&:last-child': {
      borderRadius: `0 ${vars.radius} ${vars.radius} 0`,
    },
    '&[data-active]': {
      outlineOffset: '-1px',
      outline: `2px solid ${vars.color.ring}`,
      zIndex: 1,
    },
  },
})

export const separator = style({
  display: 'flex',
  alignItems: 'center',
  padding: '0 0.25rem',
  color: vars.color.mutedForeground,
})
