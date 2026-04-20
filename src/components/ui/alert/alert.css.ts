import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { style, globalStyle } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const alertRecipe = recipe({
  base: {
    position: 'relative',
    width: '100%',
    borderRadius: vars.radius,
    border: `1px solid ${vars.color.border}`,
    padding: '1rem',
    paddingLeft: '2.75rem',
  },
  variants: {
    variant: {
      default: {
        backgroundColor: vars.color.background,
        color: vars.color.foreground,
      },
      destructive: {
        color: vars.color.destructive,
        borderColor: vars.color.destructive,
      },
    },
  },
  defaultVariants: { variant: 'default' },
})

// Base recipe class name for scoped globalStyles
const alertBase = style({
  position: 'relative',
  paddingLeft: '2.75rem',
})

globalStyle(`${alertBase} > svg`, {
  position: 'absolute',
  left: '1rem',
  top: '1rem',
  color: 'currentColor',
})

globalStyle(`${alertBase} > svg + div`, {
  transform: 'translateY(-3px)',
})

export const alertTitle = style({
  marginBottom: '0.25rem',
  fontWeight: 500,
  lineHeight: 1,
  letterSpacing: '-0.01em',
})

export const alertDescription = style({
  fontSize: '0.875rem',
  lineHeight: 1.5,
})

export type AlertVariants = RecipeVariants<typeof alertRecipe>
