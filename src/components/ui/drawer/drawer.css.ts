import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut, slideInFromBottom } from '@/styles/keyframes.css'

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  backgroundColor: 'rgba(0,0,0,0.5)',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.15s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.15s ease` },
  },
})

export const popup = style({
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  zIndex: 50,
  marginTop: '6rem',
  display: 'flex',
  height: 'auto',
  maxHeight: '96dvh',
  flexDirection: 'column',
  borderRadius: `${vars.radius} ${vars.radius} 0 0`,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
  selectors: {
    '&[data-open]': { animation: `${slideInFromBottom} 0.3s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.2s ease` },
  },
})

export const handle = style({
  margin: '0 auto',
  marginTop: '1rem',
  marginBottom: '0.5rem',
  height: '0.25rem',
  width: '6rem',
  flexShrink: 0,
  borderRadius: '9999px',
  backgroundColor: vars.color.muted,
})

export const header = style({
  display: 'grid',
  gap: '0.375rem',
  padding: '1rem',
  textAlign: 'center',
})

export const footer = style({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '1rem',
})

export const title = style({
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: 1,
})

export const description = style({
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})
