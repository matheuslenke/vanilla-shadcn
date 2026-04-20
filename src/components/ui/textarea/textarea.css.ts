import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  minHeight: '5rem',
  width: '100%',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.input}`,
  backgroundColor: 'transparent',
  padding: '0.5rem 0.75rem',
  fontSize: '0.875rem',
  resize: 'vertical',
  outline: 'none',
  selectors: {
    '&::placeholder': {
      color: vars.color.mutedForeground,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})
