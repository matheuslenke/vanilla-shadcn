import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const item = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
})

export const label = style({
  fontSize: '0.875rem',
  fontWeight: 500,
  lineHeight: 1,
  selectors: {
    '&[data-error]': {
      color: vars.color.destructive,
    },
  },
})

export const control = style({})

export const description = style({
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})

export const message = style({
  fontSize: '0.875rem',
  fontWeight: 500,
  color: vars.color.destructive,
})
