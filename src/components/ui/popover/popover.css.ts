import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut } from '@/styles/keyframes.css'

export const popup = style({
  zIndex: 50,
  width: '18rem',
  borderRadius: `calc(${vars.radius} + 2px)`,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.popover,
  color: vars.color.popoverForeground,
  padding: '1rem',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
  outline: 'none',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.15s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.1s ease` },
  },
})
