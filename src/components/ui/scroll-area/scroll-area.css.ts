import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  position: 'relative',
  overflow: 'hidden',
})

export const viewport = style({
  height: '100%',
  width: '100%',
  borderRadius: 'inherit',
  overflowX: 'auto',
  overflowY: 'auto',
})

export const scrollbar = style({
  display: 'flex',
  touchAction: 'none',
  userSelect: 'none',
  transition: 'background 0.15s ease',
  selectors: {
    '&[data-orientation="vertical"]': {
      width: '0.625rem',
      borderLeft: '1px solid transparent',
      padding: '1px',
    },
    '&[data-orientation="horizontal"]': {
      height: '0.625rem',
      flexDirection: 'column',
      borderTop: '1px solid transparent',
      padding: '1px',
    },
    '&:hover': {
      backgroundColor: vars.color.muted,
    },
  },
})

export const thumb = style({
  position: 'relative',
  flex: 1,
  borderRadius: '9999px',
  backgroundColor: vars.color.border,
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '100%',
      height: '100%',
      minWidth: '44px',
      minHeight: '44px',
    },
  },
})
