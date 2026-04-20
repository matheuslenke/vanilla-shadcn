import { style, globalStyle } from '@vanilla-extract/css'

export const root = style({
  position: 'relative',
  width: '100%',
})

globalStyle(`${root} > *`, {
  position: 'absolute',
  height: '100%',
  width: '100%',
  inset: 0,
  objectFit: 'cover',
})
