import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './textarea.css'

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea className={cn(styles.root, className)} ref={ref} {...props} />
  ),
)
Textarea.displayName = 'Textarea'

export { Textarea }
