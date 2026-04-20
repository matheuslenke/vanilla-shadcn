// Requires: npm install recharts
import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const wrapper = style({
  position: 'relative',
})

export const container = style({
  display: 'flex',
  aspectRatio: '4/3',
  justifyContent: 'center',
  fontSize: '0.75rem',
  vars: {
    '--color-1': vars.color.chart1,
    '--color-2': vars.color.chart2,
    '--color-3': vars.color.chart3,
    '--color-4': vars.color.chart4,
    '--color-5': vars.color.chart5,
  },
})

globalStyle(`${container} .recharts-cartesian-axis-tick text`, {
  fill: vars.color.mutedForeground,
})

globalStyle(`${container} .recharts-cartesian-grid line`, {
  stroke: vars.color.border,
})

globalStyle(`${container} .recharts-tooltip-wrapper`, {
  outline: 'none',
})
