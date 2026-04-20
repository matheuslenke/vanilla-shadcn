import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut } from '@/styles/keyframes.css'

export const popup = style({
  zIndex: 50,
  overflow: 'hidden',
  borderRadius: vars.radius,
  backgroundColor: vars.color.primary,
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.75rem',
  color: vars.color.primaryForeground,
  boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.15s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.1s ease` },
  },
})
