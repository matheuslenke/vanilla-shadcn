// Requires: npm install embla-carousel-react
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  position: 'relative',
})

export const viewport = style({
  overflow: 'hidden',
})

export const container = style({
  display: 'flex',
  selectors: {
    '[data-orientation="horizontal"] &': {
      flexDirection: 'row',
    },
    '[data-orientation="vertical"] &': {
      flexDirection: 'column',
      marginTop: 'calc(-1 * 1rem)',
    },
  },
})

export const item = style({
  minWidth: 0,
  flexShrink: 0,
  flexGrow: 0,
  flexBasis: '100%',
  selectors: {
    '[data-orientation="vertical"] &': {
      paddingTop: '1rem',
    },
    '[data-orientation="horizontal"] &': {
      paddingLeft: '1rem',
    },
  },
})

export const prevButton = style({
  position: 'absolute',
  height: '2rem',
  width: '2rem',
  left: '-3rem',
  top: '50%',
  transform: 'translateY(-50%)',
  borderRadius: '9999px',
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'background 0.15s ease',
  selectors: {
    '&:hover': { backgroundColor: vars.color.accent },
    '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
  },
})

export const nextButton = style([prevButton, {
  left: 'auto',
  right: '-3rem',
}])
