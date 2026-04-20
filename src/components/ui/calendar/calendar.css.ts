// Requires: npm install react-day-picker
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  padding: '0.75rem',
})

// react-day-picker v9 uses CSS custom properties — override them here
export const wrapper = style({
  vars: {
    '--rdp-accent-color': vars.color.primary,
    '--rdp-background-color': vars.color.accent,
    '--rdp-accent-color-dark': vars.color.primary,
    '--rdp-background-color-dark': vars.color.accent,
  },
})
