import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'inline-flex',
  height: '1.25rem',
  width: '2.25rem',
  flexShrink: 0,
  cursor: 'pointer',
  alignItems: 'center',
  borderRadius: '9999px',
  border: '2px solid transparent',
  transition: 'background 0.15s ease',
  backgroundColor: vars.color.input,
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
    '&[data-checked]': {
      backgroundColor: vars.color.primary,
    },
  },
})

export const thumb = style({
  pointerEvents: 'none',
  display: 'block',
  height: '1rem',
  width: '1rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.background,
  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
  transition: 'transform 0.15s ease',
  transform: 'translateX(0)',
  selectors: {
    '[data-checked] &': {
      transform: 'translateX(1rem)',
    },
  },
})
