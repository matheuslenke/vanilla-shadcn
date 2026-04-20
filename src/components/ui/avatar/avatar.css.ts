import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  position: 'relative',
  display: 'flex',
  height: '2.5rem',
  width: '2.5rem',
  flexShrink: 0,
  overflow: 'hidden',
  borderRadius: '9999px',
})

export const image = style({
  aspectRatio: '1',
  height: '100%',
  width: '100%',
  objectFit: 'cover',
})

export const fallback = style({
  display: 'flex',
  height: '100%',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: vars.color.muted,
  color: vars.color.mutedForeground,
  fontSize: '0.875rem',
  fontWeight: 500,
})
