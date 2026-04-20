import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  touchAction: 'none',
  userSelect: 'none',
  alignItems: 'center',
  selectors: {
    '&[data-orientation="vertical"]': {
      flexDirection: 'column',
      minHeight: '100px',
      width: 'auto',
    },
  },
})

export const track = style({
  position: 'relative',
  height: '0.375rem',
  width: '100%',
  flexGrow: 1,
  overflow: 'hidden',
  borderRadius: '9999px',
  backgroundColor: vars.color.muted,
  selectors: {
    '[data-orientation="vertical"] &': {
      width: '0.375rem',
      height: '100%',
    },
  },
})

export const range = style({
  position: 'absolute',
  height: '100%',
  backgroundColor: vars.color.primary,
  selectors: {
    '[data-orientation="vertical"] &': {
      width: '100%',
    },
  },
})

export const thumb = style({
  display: 'block',
  height: '1.25rem',
  width: '1.25rem',
  borderRadius: '9999px',
  border: `2px solid ${vars.color.primary}`,
  backgroundColor: vars.color.background,
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  transition: 'box-shadow 0.15s ease',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
})
