import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'flex',
  height: '2.25rem',
  width: '100%',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.input}`,
  backgroundColor: 'transparent',
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  paddingTop: '0.25rem',
  paddingBottom: '0.25rem',
  fontSize: '0.875rem',
  transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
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
    '&[type="file"]': {
      border: 'none',
      backgroundColor: 'transparent',
      fontSize: '0.875rem',
      fontWeight: 500,
    },
  },
})
