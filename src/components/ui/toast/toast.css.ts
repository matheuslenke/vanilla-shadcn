import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { slideInFromRight, slideOutToRight, fadeOut } from '@/styles/keyframes.css'

export const viewport = style({
  position: 'fixed',
  top: 0,
  zIndex: 100,
  display: 'flex',
  maxHeight: '100dvh',
  width: '100%',
  flexDirection: 'column-reverse',
  padding: '1rem',
  '@media': {
    '(min-width: 640px)': {
      bottom: 0,
      right: 0,
      top: 'auto',
      flexDirection: 'column',
      maxWidth: '26rem',
    },
  },
})

export const root = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
  overflow: 'hidden',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
  padding: '1.5rem',
  paddingRight: '2rem',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  transition: 'all 0.15s ease',
  selectors: {
    '&[data-open]': { animation: `${slideInFromRight} 0.3s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.15s ease` },
    '&[data-swipe-end]': { animation: `${slideOutToRight} 0.3s ease` },
    '&[data-type="destructive"]': {
      borderColor: vars.color.destructive,
      backgroundColor: vars.color.destructive,
      color: vars.color.destructiveForeground,
    },
  },
})

export const title = style({
  fontSize: '0.875rem',
  fontWeight: 600,
})

export const description = style({
  fontSize: '0.875rem',
  opacity: 0.9,
})

export const close = style({
  position: 'absolute',
  right: '0.5rem',
  top: '0.5rem',
  borderRadius: vars.radius,
  padding: '0.125rem',
  opacity: 0.5,
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  color: 'currentColor',
  transition: 'opacity 0.15s ease',
  selectors: {
    '&:hover': { opacity: 1 },
    '&:focus': { opacity: 1, outline: `2px solid ${vars.color.ring}`, outlineOffset: '2px' },
  },
})

export const action = style({
  display: 'inline-flex',
  height: '2rem',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: 'transparent',
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'background 0.15s ease',
  selectors: {
    '&:hover': { backgroundColor: vars.color.muted },
    '&:focus': { outline: `2px solid ${vars.color.ring}`, outlineOffset: '2px' },
  },
})
