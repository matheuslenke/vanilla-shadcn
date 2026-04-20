import * as React from 'react'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import * as styles from './drawer.css'

const Drawer = BaseDialog.Root
const DrawerTrigger = BaseDialog.Trigger
const DrawerClose = BaseDialog.Close
const DrawerPortal = BaseDialog.Portal

const DrawerOverlay = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseDialog.Backdrop>
>(({ className, ...props }, ref) => (
  <BaseDialog.Backdrop ref={ref} className={cn(styles.overlay, className)} {...props} />
))
DrawerOverlay.displayName = 'DrawerOverlay'

const DrawerContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseDialog.Popup>
>(({ className, children, ...props }, ref) => (
  <BaseDialog.Portal>
    <BaseDialog.Backdrop className={styles.overlay} />
    <BaseDialog.Popup ref={ref} className={cn(styles.popup, className)} {...props}>
      <div className={styles.handle} />
      {children}
    </BaseDialog.Popup>
  </BaseDialog.Portal>
))
DrawerContent.displayName = 'DrawerContent'

const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(styles.header, className)} {...props} />
)
DrawerHeader.displayName = 'DrawerHeader'

const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(styles.footer, className)} {...props} />
)
DrawerFooter.displayName = 'DrawerFooter'

const DrawerTitle = React.forwardRef<HTMLHeadingElement, React.ComponentPropsWithoutRef<typeof BaseDialog.Title>>(
  ({ className, ...props }, ref) => <BaseDialog.Title ref={ref} className={cn(styles.title, className)} {...props} />,
)
DrawerTitle.displayName = 'DrawerTitle'

const DrawerDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<typeof BaseDialog.Description>>(
  ({ className, ...props }, ref) => <BaseDialog.Description ref={ref} className={cn(styles.description, className)} {...props} />,
)
DrawerDescription.displayName = 'DrawerDescription'

export { Drawer, DrawerPortal, DrawerOverlay, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription }
