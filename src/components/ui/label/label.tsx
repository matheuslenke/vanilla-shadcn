import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './label.css'

const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label ref={ref} className={cn(styles.root, className)} {...props} />
  ),
)
Label.displayName = 'Label'

export { Label }
