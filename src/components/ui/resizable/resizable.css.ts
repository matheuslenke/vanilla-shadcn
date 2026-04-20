// Requires: npm install react-resizable-panels
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const panelGroup = style({
  display: 'flex',
  height: '100%',
  width: '100%',
  selectors: {
    '&[data-panel-group-direction="vertical"]': {
      flexDirection: 'column',
    },
  },
})

export const handle = style({
  position: 'relative',
  display: 'flex',
  width: '0.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: vars.color.border,
  cursor: 'col-resize',
  transition: 'background 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '[data-panel-group-direction="vertical"] &': {
      width: '100%',
      height: '0.25rem',
      cursor: 'row-resize',
    },
  },
})

export const handleIcon = style({
  zIndex: 10,
  display: 'flex',
  height: '1rem',
  width: '0.75rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '0.125rem',
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.border,
})
