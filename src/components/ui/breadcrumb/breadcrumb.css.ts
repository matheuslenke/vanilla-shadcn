import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const root = style({})

export const list = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.375rem',
  listStyle: 'none',
  padding: 0,
  margin: 0,
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
  lineHeight: '20px',
})

export const item = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.375rem',
})

export const separator = style({
  display: 'flex',
  alignItems: 'center',
})

globalStyle(`${separator} svg`, { width: '0.875rem', height: '0.875rem' })

export const link = style({
  color: vars.color.mutedForeground,
  transition: 'color 0.15s ease',
  textDecoration: 'none',
  selectors: {
    '&:hover': { color: vars.color.foreground },
  },
})

export const page = style({
  color: vars.color.foreground,
  fontWeight: 500,
})

export const ellipsis = style({
  display: 'flex',
  width: '2.25rem',
  height: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center',
})
