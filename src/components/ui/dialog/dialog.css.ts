import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut, slideInFromTop } from '@/styles/keyframes.css'

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  backgroundColor: 'rgba(0,0,0,0.5)',
  selectors: {
    '&[data-open]': {
      animation: `${fadeIn} 0.15s ease`,
    },
    '&[data-closed]': {
      animation: `${fadeOut} 0.15s ease`,
    },
  },
})

export const popup = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  zIndex: 50,
  display: 'grid',
  width: '100%',
  maxWidth: '32rem',
  transform: 'translate(-50%, -50%)',
  gap: '1rem',
  borderRadius: `calc(${vars.radius} + 2px)`,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
  padding: '1.5rem',
  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
  selectors: {
    '&[data-open]': {
      animation: `${slideInFromTop} 0.15s ease`,
    },
    '&[data-closed]': {
      animation: `${fadeOut} 0.1s ease`,
    },
  },
})

export const header = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  textAlign: 'center',
  '@media': {
    '(min-width: 640px)': { textAlign: 'left' },
  },
})

export const footer = style({
  display: 'flex',
  flexDirection: 'column-reverse',
  gap: '0.5rem',
  '@media': {
    '(min-width: 640px)': { flexDirection: 'row', justifyContent: 'flex-end' },
  },
})

export const title = style({
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: 1,
  letterSpacing: '-0.01em',
})

export const description = style({
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})

export const close = style({
  position: 'absolute',
  right: '1rem',
  top: '1rem',
  borderRadius: `calc(${vars.radius} - 2px)`,
  opacity: 0.7,
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  padding: '0.25rem',
  transition: 'opacity 0.15s ease',
  selectors: {
    '&:hover': { opacity: 1 },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
  },
})
