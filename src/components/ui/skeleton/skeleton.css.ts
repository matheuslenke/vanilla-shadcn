import { style } from '@vanilla-extract/css'
import { pulse } from '@/styles/keyframes.css'
import { vars } from '@/styles/theme.css'

export const root = style({
  borderRadius: vars.radius,
  backgroundColor: vars.color.muted,
  animation: `${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
})
