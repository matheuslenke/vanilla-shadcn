import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  position: 'relative',
  height: '0.5rem',
  width: '100%',
  overflow: 'hidden',
  borderRadius: '9999px',
  backgroundColor: vars.color.muted,
})

export const indicator = style({
  height: '100%',
  width: '100%',
  flex: 1,
  backgroundColor: vars.color.primary,
  transition: 'transform 0.15s ease',
  transformOrigin: 'left',
})
