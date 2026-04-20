import * as React from 'react'
import { Meter as BaseMeter } from '@base-ui/react/meter'
import { cn } from '@/lib/utils'
import * as styles from './meter.css'

const Meter = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMeter.Root>
>(({ className, value, ...props }, ref) => (
  <BaseMeter.Root ref={ref} value={value} className={cn(styles.root, className)} {...props}>
    <BaseMeter.Track className={styles.root}>
      <BaseMeter.Indicator className={styles.indicator} />
    </BaseMeter.Track>
  </BaseMeter.Root>
))
Meter.displayName = 'Meter'

export { Meter }
