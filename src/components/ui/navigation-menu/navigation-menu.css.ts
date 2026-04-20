import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn } from '@/styles/keyframes.css'

export const root = style({
  position: 'relative',
  zIndex: 10,
  display: 'flex',
  maxWidth: 'max-content',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
})

export const list = style({
  display: 'flex',
  flex: 1,
  listStyle: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
  margin: 0,
  padding: 0,
})

export const trigger = style({
  display: 'inline-flex',
  height: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
  borderRadius: vars.radius,
  backgroundColor: vars.color.background,
  paddingLeft: '1rem',
  paddingRight: '1rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  cursor: 'pointer',
  border: 'none',
  transition: 'background 0.15s ease, color 0.15s ease',
  color: vars.color.foreground,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
    '&:focus': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
      outline: 'none',
    },
  },
})

globalStyle(`${trigger} svg`, {
  width: '0.75rem',
  height: '0.75rem',
  flexShrink: 0,
  transition: 'transform 0.2s ease',
})

globalStyle(`${trigger}[data-popup-open] svg`, {
  transform: 'rotate(-180deg)',
})

export const viewport = style({
  position: 'absolute',
  left: 0,
  top: '100%',
  display: 'flex',
  justifyContent: 'center',
})

export const content = style({
  position: 'absolute',
  left: 0,
  top: 0,
  width: '100%',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.2s ease` },
  },
})

export const popup = style({
  transformOrigin: 'top center',
  backgroundColor: vars.color.popover,
  color: vars.color.popoverForeground,
  border: `1px solid ${vars.color.border}`,
  borderRadius: `calc(${vars.radius} + 2px)`,
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  padding: '0.5rem',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.15s ease` },
  },
})

export const link = style({
  display: 'block',
  userSelect: 'none',
  gap: '0.25rem',
  borderRadius: vars.radius,
  padding: '0.75rem',
  textDecoration: 'none',
  lineHeight: 1,
  transition: 'background 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
    },
    '&:focus': {
      backgroundColor: vars.color.accent,
      color: vars.color.accentForeground,
      outline: 'none',
    },
  },
})

export const linkTitle = style({
  fontSize: '0.875rem',
  fontWeight: 500,
  lineHeight: 1,
  marginBottom: '0.25rem',
})

export const linkDescription = style({
  lineHeight: 1.5,
  color: vars.color.mutedForeground,
  fontSize: '0.75rem',
})

export const indicator = style({
  top: '100%',
  zIndex: 1,
  display: 'flex',
  height: '0.375rem',
  alignItems: 'flex-end',
  justifyContent: 'center',
  overflow: 'hidden',
})
