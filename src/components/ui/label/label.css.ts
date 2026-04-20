import { style } from '@vanilla-extract/css'

export const root = style({
  fontSize: '0.875rem',
  fontWeight: 500,
  lineHeight: 1,
  selectors: {
    '&[data-disabled]': {
      cursor: 'not-allowed',
      opacity: 0.7,
    },
  },
})
