import * as React from 'react'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { cn } from '@/lib/utils'
import * as styles from './number-field.css'

const NumberField = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseNumberField.Root>
>(({ className, ...props }, ref) => (
  <BaseNumberField.Root ref={ref} className={cn(styles.root, className)} {...props} />
))
NumberField.displayName = 'NumberField'

const NumberFieldGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseNumberField.Group>
>(({ className, ...props }, ref) => (
  <BaseNumberField.Group ref={ref} className={cn(styles.group, className)} {...props} />
))
NumberFieldGroup.displayName = 'NumberFieldGroup'

const NumberFieldInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithoutRef<typeof BaseNumberField.Input>
>(({ className, ...props }, ref) => (
  <BaseNumberField.Input ref={ref} className={cn(styles.input, className)} {...props} />
))
NumberFieldInput.displayName = 'NumberFieldInput'

const NumberFieldDecrement = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseNumberField.Decrement>
>(({ className, children, ...props }, ref) => (
  <BaseNumberField.Decrement ref={ref} className={cn(styles.button, className)} {...props}>
    {children ?? (
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg>
    )}
  </BaseNumberField.Decrement>
))
NumberFieldDecrement.displayName = 'NumberFieldDecrement'

const NumberFieldIncrement = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseNumberField.Increment>
>(({ className, children, ...props }, ref) => (
  <BaseNumberField.Increment ref={ref} className={cn(styles.button, className)} {...props}>
    {children ?? (
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
    )}
  </BaseNumberField.Increment>
))
NumberFieldIncrement.displayName = 'NumberFieldIncrement'

export { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldDecrement, NumberFieldIncrement }
