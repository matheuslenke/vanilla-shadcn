import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './input.css'

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(styles.root, className)}
      ref={ref}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

export { Input }
