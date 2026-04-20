import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut } from '@/styles/keyframes.css'

export const popup = style({
  zIndex: 50,
  minWidth: '8rem',
  overflow: 'hidden',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.popover,
  color: vars.color.popoverForeground,
  padding: '0.25rem',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.1s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.1s ease` },
  },
})

export const item = style({
  position: 'relative',
  display: 'flex',
  cursor: 'pointer',
  userSelect: 'none',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: `calc(${vars.radius} - 2px)`,
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.875rem',
  outline: 'none',
  border: 'none',
  backgroundColor: 'transparent',
  width: '100%',
  color: vars.color.popoverForeground,
  transition: 'background 0.1s ease',
  selectors: {
    '&:hover, &[data-highlighted]': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
    '&[data-disabled]': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
})

export const checkboxItem = style([item, {
  paddingLeft: '2rem',
}])

export const radioItem = style([item, {
  paddingLeft: '2rem',
}])

export const label = style({
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.75rem',
  fontWeight: 600,
  color: vars.color.mutedForeground,
})

export const separator = style({
  marginLeft: '-0.25rem',
  marginRight: '-0.25rem',
  marginTop: '0.25rem',
  marginBottom: '0.25rem',
  height: '1px',
  backgroundColor: vars.color.border,
})

export const shortcut = style({
  marginLeft: 'auto',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  opacity: 0.6,
})

export const subTrigger = style([item, {
  selectors: {
    '&[data-submenu-open]': {
      backgroundColor: vars.color.accent,
    },
  },
}])

export const indicator = style({
  position: 'absolute',
  left: '0.5rem',
  display: 'flex',
  height: '0.875rem',
  width: '0.875rem',
  alignItems: 'center',
  justifyContent: 'center',
})
