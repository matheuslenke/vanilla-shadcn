import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

export const badgeRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '9999px',
    border: '1px solid transparent',
    paddingLeft: '0.625rem',
    paddingRight: '0.625rem',
    paddingTop: '0.125rem',
    paddingBottom: '0.125rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    lineHeight: 1,
    transition: 'color 0.15s ease',
    selectors: {
      '&:focus': {
        outline: `2px solid ${vars.color.ring}`,
        outlineOffset: '2px',
      },
    },
  },
  variants: {
    variant: {
      default: {
        backgroundColor: vars.color.primary,
        color: vars.color.primaryForeground,
        borderColor: 'transparent',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
      },
      secondary: {
        backgroundColor: vars.color.secondary,
        color: vars.color.secondaryForeground,
        borderColor: 'transparent',
      },
      destructive: {
        backgroundColor: vars.color.destructive,
        color: vars.color.destructiveForeground,
        borderColor: 'transparent',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
      },
      outline: {
        color: vars.color.foreground,
        borderColor: vars.color.border,
        backgroundColor: 'transparent',
      },
    },
  },
  defaultVariants: { variant: 'default' },
})

export type BadgeVariants = RecipeVariants<typeof badgeRecipe>
