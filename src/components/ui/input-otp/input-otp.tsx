// Requires: npm install input-otp
import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './input-otp.css'

// Placeholder — full implementation requires input-otp package
const InputOTP = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { maxLength?: number }>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn(styles.root, className)} {...props} />
  ),
)
InputOTP.displayName = 'InputOTP'

const InputOTPGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.group, className)} {...props} />,
)
InputOTPGroup.displayName = 'InputOTPGroup'

const InputOTPSlot = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { index?: number }>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.slot, className)} {...props} />,
)
InputOTPSlot.displayName = 'InputOTPSlot'

const InputOTPSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => (
    <div ref={ref} role="separator" className={styles.separator} {...props}>
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg>
    </div>
  ),
)
InputOTPSeparator.displayName = 'InputOTPSeparator'

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
