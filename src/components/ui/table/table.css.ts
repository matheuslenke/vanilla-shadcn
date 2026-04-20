import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const wrapper = style({
  position: 'relative',
  width: '100%',
  overflowX: 'auto',
})

export const root = style({
  width: '100%',
  captionSide: 'bottom',
  fontSize: '0.875rem',
  borderCollapse: 'collapse',
})

export const header = style({})

export const body = style({})

export const footer = style({
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.muted,
})

globalStyle(`${footer} tr:last-child`, { borderBottom: 'none' })

export const row = style({
  borderBottom: `1px solid ${vars.color.border}`,
  transition: 'background 0.15s ease',
  selectors: {
    '&[data-state="selected"]': {
      backgroundColor: vars.color.muted,
    },
    'tbody &:hover': {
      backgroundColor: vars.color.muted,
    },
  },
})

export const head = style({
  height: '3rem',
  paddingLeft: '1rem',
  paddingRight: '1rem',
  textAlign: 'left',
  verticalAlign: 'middle',
  fontWeight: 500,
  color: vars.color.mutedForeground,
  whiteSpace: 'nowrap',
  selectors: {
    '&[data-sort]': { cursor: 'pointer', userSelect: 'none' },
  },
})

export const cell = style({
  padding: '1rem',
  verticalAlign: 'middle',
})

export const caption = style({
  marginTop: '1rem',
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})
