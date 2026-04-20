import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  borderRadius: `calc(${vars.radius} + 2px)`,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.card,
  color: vars.color.cardForeground,
  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
})

export const header = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  padding: '1.5rem',
})

export const title = style({
  fontWeight: 600,
  lineHeight: 1,
  letterSpacing: '-0.02em',
  fontSize: '1.125rem',
})

export const description = style({
  color: vars.color.mutedForeground,
  fontSize: '0.875rem',
})

export const content = style({
  padding: '1.5rem',
  paddingTop: 0,
})

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  padding: '1.5rem',
  paddingTop: 0,
})
