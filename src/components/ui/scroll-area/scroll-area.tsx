import * as React from 'react'
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import { cn } from '@/lib/utils'
import * as styles from './scroll-area.css'

const ScrollArea = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseScrollArea.Root>
>(({ className, children, ...props }, ref) => (
  <BaseScrollArea.Root ref={ref} className={cn(styles.root, className)} {...props}>
    <BaseScrollArea.Viewport className={styles.viewport}>
      {children}
    </BaseScrollArea.Viewport>
    <ScrollBar orientation="vertical" />
    <ScrollBar orientation="horizontal" />
  </BaseScrollArea.Root>
))
ScrollArea.displayName = 'ScrollArea'

const ScrollBar = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseScrollArea.Scrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <BaseScrollArea.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn(styles.scrollbar, className)}
    {...props}
  >
    <BaseScrollArea.Thumb className={styles.thumb} />
  </BaseScrollArea.Scrollbar>
))
ScrollBar.displayName = 'ScrollBar'

export { ScrollArea, ScrollBar }
