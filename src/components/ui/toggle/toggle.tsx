import * as React from 'react'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import { cn } from '@/lib/utils'
import { toggleRecipe, type ToggleVariants } from './toggle.css'

interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof BaseToggle>,
    NonNullable<ToggleVariants> {}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, variant, size, ...props }, ref) => (
    <BaseToggle
      ref={ref}
      className={cn(toggleRecipe({ variant, size }), className)}
      {...props}
    />
  ),
)
Toggle.displayName = 'Toggle'

export { Toggle, toggleRecipe }
