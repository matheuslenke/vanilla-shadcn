import * as React from 'react'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { cn } from '@/lib/utils'
import * as styles from './switch.css'

const Switch = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseSwitch.Root>
>(({ className, ...props }, ref) => (
  <BaseSwitch.Root ref={ref} className={cn(styles.root, className)} {...props}>
    <BaseSwitch.Thumb className={styles.thumb} />
  </BaseSwitch.Root>
))
Switch.displayName = 'Switch'

export { Switch }
