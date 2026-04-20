import * as React from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { cn } from '@/lib/utils'
import * as styles from './toggle-group.css'
import { Toggle, toggleRecipe } from '../toggle/toggle'
import type { ToggleVariants } from '../toggle/toggle.css'

interface ToggleGroupProps
  extends React.ComponentPropsWithoutRef<typeof BaseToggleGroup>,
    NonNullable<ToggleVariants> {}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  ({ className, variant, size, children, ...props }, ref) => (
    <BaseToggleGroup ref={ref} className={cn(styles.root, className)} {...props}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<ToggleVariants>, { variant, size })
        }
        return child
      })}
    </BaseToggleGroup>
  ),
)
ToggleGroup.displayName = 'ToggleGroup'

const ToggleGroupItem = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof Toggle>
>(({ className, variant, size, ...props }, ref) => (
  <Toggle
    ref={ref}
    variant={variant}
    size={size}
    className={cn(toggleRecipe({ variant, size }), className)}
    {...props}
  />
))
ToggleGroupItem.displayName = 'ToggleGroupItem'

export { ToggleGroup, ToggleGroupItem }
