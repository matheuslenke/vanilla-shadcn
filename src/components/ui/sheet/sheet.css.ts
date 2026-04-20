import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'
import { fadeIn, fadeOut, slideInFromLeft, slideInFromRight, slideInFromTop, slideInFromBottom, slideOutToLeft, slideOutToRight } from '@/styles/keyframes.css'

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  backgroundColor: 'rgba(0,0,0,0.5)',
  selectors: {
    '&[data-open]': { animation: `${fadeIn} 0.15s ease` },
    '&[data-closed]': { animation: `${fadeOut} 0.15s ease` },
  },
})

export const sheetRecipe = recipe({
  base: {
    position: 'fixed',
    zIndex: 50,
    gap: '1rem',
    backgroundColor: vars.color.background,
    padding: '1.5rem',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
  },
  variants: {
    side: {
      top: {
        inset: '0 0 auto 0',
        borderBottom: `1px solid ${vars.color.border}`,
        selectors: {
          '&[data-open]': { animation: `${slideInFromTop} 0.3s ease` },
          '&[data-closed]': { animation: `${fadeOut} 0.15s ease` },
        },
      },
      bottom: {
        inset: 'auto 0 0 0',
        borderTop: `1px solid ${vars.color.border}`,
        selectors: {
          '&[data-open]': { animation: `${slideInFromBottom} 0.3s ease` },
          '&[data-closed]': { animation: `${fadeOut} 0.15s ease` },
        },
      },
      left: {
        inset: '0 auto 0 0',
        height: '100%',
        width: '75%',
        maxWidth: '24rem',
        borderRight: `1px solid ${vars.color.border}`,
        selectors: {
          '&[data-open]': { animation: `${slideInFromLeft} 0.3s ease` },
          '&[data-closed]': { animation: `${slideOutToLeft} 0.3s ease` },
        },
      },
      right: {
        inset: '0 0 0 auto',
        height: '100%',
        width: '75%',
        maxWidth: '24rem',
        borderLeft: `1px solid ${vars.color.border}`,
        selectors: {
          '&[data-open]': { animation: `${slideInFromRight} 0.3s ease` },
          '&[data-closed]': { animation: `${slideOutToRight} 0.3s ease` },
        },
      },
    },
  },
  defaultVariants: { side: 'right' },
})

export const header = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
})

export const footer = style({
  display: 'flex',
  flexDirection: 'column-reverse',
  gap: '0.5rem',
  '@media': {
    '(min-width: 640px)': { flexDirection: 'row', justifyContent: 'flex-end' },
  },
})

export const title = style({
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: 1,
})

export const description = style({
  fontSize: '0.875rem',
  color: vars.color.mutedForeground,
})

export const close = style({
  position: 'absolute',
  right: '1rem',
  top: '1rem',
  borderRadius: `calc(${vars.radius} - 2px)`,
  opacity: 0.7,
  cursor: 'pointer',
  border: 'none',
  backgroundColor: 'transparent',
  padding: '0.25rem',
  transition: 'opacity 0.15s ease',
  selectors: {
    '&:hover': { opacity: 1 },
    '&:focus-visible': { outline: `2px solid ${vars.color.ring}`, outlineOffset: '2px' },
  },
})

export type SheetVariants = RecipeVariants<typeof sheetRecipe>
