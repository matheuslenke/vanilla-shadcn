import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({
  flexShrink: 0,
  backgroundColor: vars.color.border,
  selectors: {
    '&[data-orientation="horizontal"]': {
      height: '1px',
      width: '100%',
    },
    '&[data-orientation="vertical"]': {
      height: '100%',
      width: '1px',
    },
  },
})
