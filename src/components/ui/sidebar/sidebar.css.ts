import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const provider = style({
  display: 'flex',
  minHeight: '100svh',
  width: '100%',
})

export const root = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  width: '16rem',
  minHeight: '100%',
  backgroundColor: vars.color.sidebarBackground,
  color: vars.color.sidebarForeground,
  borderRight: `1px solid ${vars.color.sidebarBorder}`,
  transition: 'width 0.2s ease',
  selectors: {
    '&[data-collapsed]': {
      width: '3rem',
    },
  },
})

export const header = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '0.5rem',
})

export const footer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '0.5rem',
  marginTop: 'auto',
})

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  overflow: 'auto',
  padding: '0.25rem',
  flex: 1,
})

export const group = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  padding: '0.25rem',
})

export const groupLabel = style({
  display: 'flex',
  height: '2rem',
  flexShrink: 0,
  alignItems: 'center',
  borderRadius: vars.radius,
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  fontSize: '0.75rem',
  fontWeight: 500,
  color: vars.color.sidebarForeground,
  opacity: 0.7,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

export const menu = style({
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  gap: '0.25rem',
  listStyle: 'none',
  margin: 0,
  padding: 0,
})

export const menuItem = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '0.25rem',
})

export const menuButton = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: '0.5rem',
  overflowX: 'hidden',
  borderRadius: vars.radius,
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  height: '2rem',
  fontSize: '0.875rem',
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.color.sidebarForeground,
  transition: 'background 0.15s ease',
  textAlign: 'left',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.sidebarAccent,
      color: vars.color.sidebarAccentForeground,
    },
    '&[aria-current="page"]': {
      backgroundColor: vars.color.sidebarPrimary,
      color: vars.color.sidebarPrimaryForeground,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.sidebarRing}`,
      outlineOffset: '2px',
    },
  },
})

export const trigger = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: '0.5rem',
  overflowX: 'hidden',
  borderRadius: vars.radius,
  paddingLeft: '0.5rem',
  paddingRight: '0.5rem',
  paddingTop: '0.375rem',
  paddingBottom: '0.375rem',
  height: '2rem',
  fontSize: '0.875rem',
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.color.sidebarForeground,
  transition: 'background 0.15s ease',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.sidebarAccent,
      color: vars.color.sidebarAccentForeground,
    },
  },
})
