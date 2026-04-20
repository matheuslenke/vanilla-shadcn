import * as React from 'react'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { cn } from '@/lib/utils'
import * as styles from './popover.css'

const Popover = BasePopover.Root
const PopoverTrigger = BasePopover.Trigger

const PopoverContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BasePopover.Popup> & { align?: 'start' | 'center' | 'end'; sideOffset?: number }
>(({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
  <BasePopover.Portal>
    <BasePopover.Positioner side="bottom" align={align} sideOffset={sideOffset}>
      <BasePopover.Popup ref={ref} className={cn(styles.popup, className)} {...props} />
    </BasePopover.Positioner>
  </BasePopover.Portal>
))
PopoverContent.displayName = 'PopoverContent'


export { Popover, PopoverTrigger, PopoverContent }
