import * as React from 'react'
import { NavigationMenu as BaseNavMenu } from '@base-ui/react/navigation-menu'
import { cn } from '@/lib/utils'
import * as styles from './navigation-menu.css'

const NavigationMenu = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseNavMenu.Root>
>(({ className, children, ...props }, ref) => (
  <BaseNavMenu.Root ref={ref} className={cn(styles.root, className)} {...props}>
    {children}
  </BaseNavMenu.Root>
))
NavigationMenu.displayName = 'NavigationMenu'

const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.ComponentPropsWithoutRef<typeof BaseNavMenu.List>
>(({ className, ...props }, ref) => (
  <BaseNavMenu.List ref={ref} className={cn(styles.list, className)} {...props} />
))
NavigationMenuList.displayName = 'NavigationMenuList'

const NavigationMenuItem = BaseNavMenu.Item

const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseNavMenu.Trigger>
>(({ className, children, ...props }, ref) => (
  <BaseNavMenu.Trigger ref={ref} className={cn(styles.trigger, className)} {...props}>
    {children}
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </BaseNavMenu.Trigger>
))
NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'

const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseNavMenu.Popup>
>(({ className, ...props }, ref) => (
  <BaseNavMenu.Portal>
    <BaseNavMenu.Positioner>
      <BaseNavMenu.Popup ref={ref} className={cn(styles.popup, className)} {...props} />
    </BaseNavMenu.Positioner>
  </BaseNavMenu.Portal>
))
NavigationMenuContent.displayName = 'NavigationMenuContent'

const NavigationMenuLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<typeof BaseNavMenu.Link>
>(({ className, ...props }, ref) => (
  <BaseNavMenu.Link ref={ref} className={cn(styles.link, className)} {...props} />
))
NavigationMenuLink.displayName = 'NavigationMenuLink'

const NavigationMenuViewport = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseNavMenu.Viewport>
>(({ className, ...props }, ref) => (
  <BaseNavMenu.Viewport ref={ref} className={cn(styles.viewport, className)} {...props} />
))
NavigationMenuViewport.displayName = 'NavigationMenuViewport'

const NavigationMenuIndicator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(styles.indicator, className)} {...props} />
))
NavigationMenuIndicator.displayName = 'NavigationMenuIndicator'

export {
  NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuContent,
  NavigationMenuTrigger, NavigationMenuLink, NavigationMenuViewport, NavigationMenuIndicator,
}
