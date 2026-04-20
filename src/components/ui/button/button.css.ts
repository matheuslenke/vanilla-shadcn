import { style, globalStyle } from '@vanilla-extract/css'
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

const buttonBase = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  whiteSpace: 'nowrap',
  borderRadius: vars.radius,
  fontSize: '0.875rem',
  fontWeight: 500,
  lineHeight: 1,
  transition: 'background 0.15s ease, color 0.15s ease, opacity 0.15s ease',
  cursor: 'pointer',
  border: 'none',
  textDecoration: 'none',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.ring}`,
      outlineOffset: '2px',
    },
    '&:disabled': {
      pointerEvents: 'none',
      opacity: 0.5,
    },
  },
})

globalStyle(`${buttonBase} svg`, {
  pointerEvents: 'none',
  flexShrink: 0,
})

export const buttonRecipe = recipe({
  base: [buttonBase],
  variants: {
    variant: {
      default: {
        background: vars.color.primary,
        color: vars.color.primaryForeground,
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        selectors: {
          '&:hover': { opacity: 0.9 },
        },
      },
      destructive: {
        background: vars.color.destructive,
        color: vars.color.destructiveForeground,
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        selectors: {
          '&:hover': { opacity: 0.9 },
        },
      },
      outline: {
        border: `1px solid ${vars.color.border}`,
        background: vars.color.background,
        color: vars.color.foreground,
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        selectors: {
          '&:hover': {
            background: vars.color.accent,
            color: vars.color.accentForeground,
          },
        },
      },
      secondary: {
        background: vars.color.secondary,
        color: vars.color.secondaryForeground,
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        selectors: {
          '&:hover': { opacity: 0.8 },
        },
      },
      ghost: {
        background: 'transparent',
        color: vars.color.foreground,
        selectors: {
          '&:hover': {
            background: vars.color.accent,
            color: vars.color.accentForeground,
          },
        },
      },
      link: {
        background: 'transparent',
        color: vars.color.primary,
        textDecoration: 'underline',
        textUnderlineOffset: '4px',
        selectors: {
          '&:hover': {
            textDecorationColor: vars.color.primary,
          },
        },
      },
    },
    size: {
      default: { height: '2.25rem', padding: '0.5rem 1rem' },
      sm: { height: '2rem', padding: '0.375rem 0.75rem', fontSize: '0.8125rem', borderRadius: vars.radius },
      lg: { height: '2.75rem', padding: '0.5rem 2rem', fontSize: '1rem', borderRadius: vars.radius },
      icon: { height: '2.25rem', width: '2.25rem', padding: 0 },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
})

export type ButtonVariants = RecipeVariants<typeof buttonRecipe>
