import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { accordionDown, accordionUp } from '@/styles/keyframes.css'

export const root = style({
  width: '100%',
})

export const item = style({
  borderBottom: `1px solid ${vars.color.border}`,
})

export const trigger = style({
  display: 'flex',
  flex: 1,
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1rem 0',
  fontWeight: 500,
  fontSize: '0.875rem',
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.color.foreground,
  textAlign: 'left',
  transition: 'color 0.15s ease',
  selectors: {
    '&:hover': { textDecoration: 'underline' },
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
  },
})

globalStyle(`${trigger} svg`, {
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  transition: 'transform 0.15s ease',
})

globalStyle(`${trigger}[data-panel-open] svg`, {
  transform: 'rotate(180deg)',
})

export const panel = style({
  overflow: 'hidden',
  fontSize: '0.875rem',
  selectors: {
    '&[data-open]': {
      animation: `${accordionDown} 0.2s ease-out`,
    },
    '&[data-closed]': {
      animation: `${accordionUp} 0.2s ease-out`,
    },
  },
})

export const content = style({
  paddingBottom: '1rem',
  paddingTop: 0,
})
