// Requires: npm install react-hook-form @hookform/resolvers zod
import * as React from 'react'
import { cn } from '@/lib/utils'
import { Label } from '../label/label'
import * as styles from './form.css'

const FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.item, className)} {...props} />,
)
FormItem.displayName = 'FormItem'

const FormLabel = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement> & { error?: boolean }>(
  ({ className, error, ...props }, ref) => (
    <Label ref={ref} data-error={error || undefined} className={cn(styles.label, className)} {...props} />
  ),
)
FormLabel.displayName = 'FormLabel'

const FormControl = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.control, className)} {...props} />,
)
FormControl.displayName = 'FormControl'

const FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <p ref={ref} className={cn(styles.description, className)} {...props} />,
)
FormDescription.displayName = 'FormDescription'

const FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    if (!children) return null
    return <p ref={ref} className={cn(styles.message, className)} {...props}>{children}</p>
  },
)
FormMessage.displayName = 'FormMessage'

export { FormItem, FormLabel, FormControl, FormDescription, FormMessage }
