import * as React from 'react'
import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { cn } from '@/lib/utils'
import * as styles from './combobox.css'

const Combobox = BaseCombobox.Root
const ComboboxValue = BaseCombobox.Value

const ComboboxTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseCombobox.Trigger>
>(({ className, children, ...props }, ref) => (
  <BaseCombobox.Trigger ref={ref} className={cn(styles.trigger, className)} {...props}>
    {children}
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: 0.5, flexShrink: 0 }}><path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" /></svg>
  </BaseCombobox.Trigger>
))
ComboboxTrigger.displayName = 'ComboboxTrigger'

const ComboboxContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseCombobox.Popup> & { sideOffset?: number }
>(({ className, children, sideOffset = 4, ...props }, ref) => (
  <BaseCombobox.Portal>
    <BaseCombobox.Positioner side="bottom" sideOffset={sideOffset}>
      <BaseCombobox.Popup ref={ref} className={cn(styles.popup, className)} {...props}>
        {children}
      </BaseCombobox.Popup>
    </BaseCombobox.Positioner>
  </BaseCombobox.Portal>
))
ComboboxContent.displayName = 'ComboboxContent'

const ComboboxInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithoutRef<typeof BaseCombobox.Input>
>(({ className, ...props }, ref) => (
  <div className={styles.inputWrapper}>
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: 0.5, flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    <BaseCombobox.Input ref={ref} className={cn(styles.input, className)} {...props} />
  </div>
))
ComboboxInput.displayName = 'ComboboxInput'

const ComboboxListbox = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseCombobox.List>
>(({ className, ...props }, ref) => (
  <BaseCombobox.List ref={ref} className={cn(styles.list, className)} {...props} />
))
ComboboxListbox.displayName = 'ComboboxListbox'

const ComboboxItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseCombobox.Item>
>(({ className, children, ...props }, ref) => (
  <BaseCombobox.Item ref={ref} className={cn(styles.item, className)} {...props}>
    {children}
  </BaseCombobox.Item>
))
ComboboxItem.displayName = 'ComboboxItem'

const ComboboxEmpty = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(styles.empty, className)} {...props} />
)

export { Combobox, ComboboxValue, ComboboxTrigger, ComboboxContent, ComboboxInput, ComboboxListbox, ComboboxItem, ComboboxEmpty }
