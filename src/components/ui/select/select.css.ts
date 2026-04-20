import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut } from '@/styles/keyframes.css'

export const trigger = style({
  display: 'flex',
  height: '2.25rem',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.input}`,
  backgroundColor: vars.color.background,
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  fontSize: '0.875rem',
  cursor: 'pointer',
  selectors: {
    '&:focus': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&[data-disabled]': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
})

globalStyle(`${trigger} > span`, {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const icon = style({
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  opacity: 0.5,
})

export const positioner = style({
  zIndex: 50,
})

export const popup = style({
  position: 'relative',
  zIndex: 50,
  maxHeight: '24rem',
  minWidth: '8rem',
  overflow: 'hidden',
  borderRadius: vars.radius,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.popover,
  color: vars.color.popoverForeground,
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.1s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.1s ease` },
  },
})

export const viewport = style({
  padding: '0.25rem',
})

export const item = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  cursor: 'pointer',
  userSelect: 'none',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: `calc(${vars.radius} - 2px)`,
  paddingLeft: '2rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  fontSize: '0.875rem',
  outline: 'none',
  border: 'none',
  backgroundColor: 'transparent',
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

export const itemIndicator = style({
  position: 'absolute',
  left: '0.5rem',
  display: 'flex',
  width: '0.875rem',
  height: '0.875rem',
  alignItems: 'center',
  justifyContent: 'center',
})

export const label = style({
  paddingLeft: '2rem',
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

export const scrollButton = style({
  display: 'flex',
  cursor: 'default',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.25rem',
  color: vars.color.foreground,
  backgroundColor: vars.color.popover,
})
