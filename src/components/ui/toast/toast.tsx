import * as React from 'react'
import { Toast as BaseToast } from '@base-ui/react/toast'
import { cn } from '@/lib/utils'
import * as styles from './toast.css'

const ToastProvider = BaseToast.Provider
const ToastViewport = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseToast.Viewport>
>(({ className, ...props }, ref) => (
  <BaseToast.Viewport ref={ref} className={cn(styles.viewport, className)} {...props} />
))
ToastViewport.displayName = 'ToastViewport'

const Toast = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseToast.Root>
>(({ className, ...props }, ref) => (
  <BaseToast.Root ref={ref} className={cn(styles.root, className)} {...props} />
))
Toast.displayName = 'Toast'

const ToastTitle = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithoutRef<typeof BaseToast.Title>
>(({ className, ...props }, ref) => (
  <BaseToast.Title ref={ref} className={cn(styles.title, className)} {...props} />
))
ToastTitle.displayName = 'ToastTitle'

const ToastDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithoutRef<typeof BaseToast.Description>
>(({ className, ...props }, ref) => (
  <BaseToast.Description ref={ref} className={cn(styles.description, className)} {...props} />
))
ToastDescription.displayName = 'ToastDescription'

const ToastClose = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseToast.Close>
>(({ className, ...props }, ref) => (
  <BaseToast.Close ref={ref} className={cn(styles.close, className)} {...props}>
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
  </BaseToast.Close>
))
ToastClose.displayName = 'ToastClose'

const ToastAction = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => <button ref={ref} className={cn(styles.action, className)} {...props} />,
)
ToastAction.displayName = 'ToastAction'

export { ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose, ToastAction }
