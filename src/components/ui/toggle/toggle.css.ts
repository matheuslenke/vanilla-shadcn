import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

export const toggleRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    borderRadius: vars.radius,
    fontSize: '0.875rem',
    fontWeight: 500,
    cursor: 'pointer',
    border: 'none',
    backgroundColor: 'transparent',
    transition: 'background 0.15s ease, color 0.15s ease',
    selectors: {
      '&:focus-visible': {
        outline: `2px solid ${vars.color.ring}`,
        outlineOffset: '2px',
      },
      '&:hover': {
        backgroundColor: vars.color.muted,
        color: vars.color.mutedForeground,
      },
      '&[data-pressed]': {
        backgroundColor: vars.color.accent,
        color: vars.color.accentForeground,
      },
      '&:disabled': {
        pointerEvents: 'none',
        opacity: 0.5,
      },
    },
  },
  variants: {
    variant: {
      default: {
        backgroundColor: 'transparent',
      },
      outline: {
        border: `1px solid ${vars.color.border}`,
        backgroundColor: 'transparent',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        selectors: {
          '&:hover': {
            backgroundColor: vars.color.accent,
            color: vars.color.accentForeground,
          },
        },
      },
    },
    size: {
      default: { height: '2.25rem', padding: '0.5rem 0.75rem', minWidth: '2.25rem' },
      sm: { height: '2rem', padding: '0.375rem 0.625rem', minWidth: '2rem' },
      lg: { height: '2.75rem', padding: '0.5rem 1.25rem', minWidth: '2.75rem' },
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
})

export type ToggleVariants = RecipeVariants<typeof toggleRecipe>
