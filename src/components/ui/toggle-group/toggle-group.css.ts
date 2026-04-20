import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
  padding: '0.25rem',
})
