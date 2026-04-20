import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './command.css'

const Command = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(styles.root, className)} {...props} />
))
Command.displayName = 'Command'

const CommandInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <div className={styles.inputWrapper}>
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, opacity: 0.5 }}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    <input ref={ref} className={cn(styles.input, className)} {...props} />
  </div>
))
CommandInput.displayName = 'CommandInput'

const CommandList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.list, className)} {...props} />,
)
CommandList.displayName = 'CommandList'

const CommandEmpty = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.empty, className)} {...props} />,
)
CommandEmpty.displayName = 'CommandEmpty'

const CommandGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { heading?: React.ReactNode }>(
  ({ className, heading, children, ...props }, ref) => (
    <div ref={ref} className={cn(styles.group, className)} {...props}>
      {heading && <div className={styles.groupLabel}>{heading}</div>}
      {children}
    </div>
  ),
)
CommandGroup.displayName = 'CommandGroup'

const CommandSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.separator, className)} {...props} />,
)
CommandSeparator.displayName = 'CommandSeparator'

const CommandItem = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => (
    <button ref={ref} role="option" className={cn(styles.item, className)} {...props} />
  ),
)
CommandItem.displayName = 'CommandItem'

const CommandShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn(styles.shortcut, className)} {...props} />
)
CommandShortcut.displayName = 'CommandShortcut'

// CommandDialog: Command wrapped in a Dialog
const CommandDialog = ({ children }: { children?: React.ReactNode }) => (
  <Command>{children}</Command>
)

export { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator }
