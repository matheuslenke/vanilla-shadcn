import * as React from 'react'
import { Menubar as BaseMenubar } from '@base-ui/react/menubar'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { cn } from '@/lib/utils'
import * as styles from './menubar.css'

const Menubar = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenubar>
>(({ className, ...props }, ref) => (
  <BaseMenubar ref={ref} className={cn(styles.root, className)} {...props} />
))
Menubar.displayName = 'Menubar'

const MenubarMenu = BaseMenu.Root
const MenubarPortal = BaseMenu.Portal

const MenubarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.Trigger>
>(({ className, ...props }, ref) => (
  <BaseMenu.Trigger ref={ref} className={cn(styles.trigger, className)} {...props} />
))
MenubarTrigger.displayName = 'MenubarTrigger'

const MenubarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.Popup> & { align?: string; alignOffset?: number; sideOffset?: number }
>(({ className, sideOffset = 8, ...props }, ref) => (
  <BaseMenu.Portal>
    <BaseMenu.Positioner side="bottom" sideOffset={sideOffset}>
      <BaseMenu.Popup ref={ref} className={cn(styles.popup, className)} {...props} />
    </BaseMenu.Positioner>
  </BaseMenu.Portal>
))
MenubarContent.displayName = 'MenubarContent'

const MenubarItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.Item> & { inset?: boolean }
>(({ className, inset: _inset, ...props }, ref) => (
  <BaseMenu.Item ref={ref} className={cn(styles.item, className)} {...props} />
))
MenubarItem.displayName = 'MenubarItem'

const MenubarSeparator = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.Separator>
>(({ className, ...props }, ref) => (
  <BaseMenu.Separator ref={ref} className={cn(styles.separator, className)} {...props} />
))
MenubarSeparator.displayName = 'MenubarSeparator'

const MenubarLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.GroupLabel> & { inset?: boolean }
>(({ className, inset: _inset, ...props }, ref) => (
  <BaseMenu.GroupLabel ref={ref} className={cn(styles.label, className)} {...props} />
))
MenubarLabel.displayName = 'MenubarLabel'

const MenubarShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn(styles.shortcut, className)} {...props} />
)
MenubarShortcut.displayName = 'MenubarShortcut'

const MenubarRadioGroup = BaseMenu.RadioGroup

const MenubarCheckboxItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <BaseMenu.CheckboxItem ref={ref} checked={checked} className={cn(styles.item, className)} style={{ paddingLeft: '2rem' }} {...props}>
    <span className={styles.indicator}>
      {checked && <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
    </span>
    {children}
  </BaseMenu.CheckboxItem>
))
MenubarCheckboxItem.displayName = 'MenubarCheckboxItem'

const MenubarRadioItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.RadioItem>
>(({ className, children, ...props }, ref) => (
  <BaseMenu.RadioItem ref={ref} className={cn(styles.item, className)} style={{ paddingLeft: '2rem' }} {...props}>
    <span className={styles.indicator}>
      <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>
    </span>
    {children}
  </BaseMenu.RadioItem>
))
MenubarRadioItem.displayName = 'MenubarRadioItem'

const MenubarSub = BaseMenu.Root

const MenubarSubTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.SubmenuTrigger> & { inset?: boolean }
>(({ className, inset: _inset, children, ...props }, ref) => (
  <BaseMenu.SubmenuTrigger ref={ref} className={cn(styles.item, className)} {...props}>
    {children}
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }} aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
  </BaseMenu.SubmenuTrigger>
))
MenubarSubTrigger.displayName = 'MenubarSubTrigger'

const MenubarSubContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseMenu.Popup>
>(({ className, ...props }, ref) => (
  <BaseMenu.Portal>
    <BaseMenu.Positioner side="right" align="start">
      <BaseMenu.Popup ref={ref} className={cn(styles.popup, className)} {...props} />
    </BaseMenu.Positioner>
  </BaseMenu.Portal>
))
MenubarSubContent.displayName = 'MenubarSubContent'

export {
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem,
  MenubarSeparator, MenubarLabel, MenubarShortcut, MenubarPortal,
  MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem,
  MenubarSub, MenubarSubTrigger, MenubarSubContent,
}
