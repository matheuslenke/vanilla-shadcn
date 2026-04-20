import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  height: '1rem',
  width: '1rem',
  flexShrink: 0,
  borderRadius: '0.25rem',
  border: `1px solid ${vars.color.primary}`,
  backgroundColor: 'transparent',
  cursor: 'pointer',
  transition: 'background 0.15s ease, border-color 0.15s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&[data-checked]': {
      backgroundColor: vars.color.primary,
      color: vars.color.primaryForeground,
    },
    '&[data-disabled]': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})

export const indicator = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'currentColor',
})
