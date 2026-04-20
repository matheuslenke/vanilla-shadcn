import { keyframes } from '@vanilla-extract/css'

export const accordionDown = keyframes({
  from: { height: '0' },
  to: { height: 'var(--base-ui-collapsible-panel-height)' },
})

export const accordionUp = keyframes({
  from: { height: 'var(--base-ui-collapsible-panel-height)' },
  to: { height: '0' },
})

export const fadeIn = keyframes({
  from: { opacity: '0' },
  to: { opacity: '1' },
})

export const fadeOut = keyframes({
  from: { opacity: '1' },
  to: { opacity: '0' },
})

export const slideInFromTop = keyframes({
  from: { transform: 'translateY(-10px)', opacity: '0' },
  to: { transform: 'translateY(0)', opacity: '1' },
})

export const slideInFromBottom = keyframes({
  from: { transform: 'translateY(10px)', opacity: '0' },
  to: { transform: 'translateY(0)', opacity: '1' },
})

export const slideInFromLeft = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(0)' },
})

export const slideInFromRight = keyframes({
  from: { transform: 'translateX(100%)' },
  to: { transform: 'translateX(0)' },
})

export const slideOutToLeft = keyframes({
  from: { transform: 'translateX(0)' },
  to: { transform: 'translateX(-100%)' },
})

export const slideOutToRight = keyframes({
  from: { transform: 'translateX(0)' },
  to: { transform: 'translateX(100%)' },
})

export const spin = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
})

export const pulse = keyframes({
  '0%, 100%': { opacity: '1' },
  '50%': { opacity: '0.5' },
})
