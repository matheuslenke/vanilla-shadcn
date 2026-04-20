import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'grid',
  gap: '0.5rem',
})

export const item = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  aspectRatio: '1',
  height: '1rem',
  width: '1rem',
  flexShrink: 0,
  borderRadius: '9999px',
  border: `1px solid ${vars.color.primary}`,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  transition: 'background 0.15s ease',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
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
  selectors: {
    '&[data-checked]': {
      // dot is shown
    },
  },
})

export const dot = style({
  width: '0.5rem',
  height: '0.5rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.primary,
  transform: 'scale(0)',
  transition: 'transform 0.15s ease',
  selectors: {
    '[data-checked] &': {
      transform: 'scale(1)',
    },
  },
})
