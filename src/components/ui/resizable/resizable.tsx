// Requires: npm install react-resizable-panels
import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './resizable.css'

// Placeholder — full implementation requires react-resizable-panels
// import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels'

const ResizablePanelGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { direction?: 'horizontal' | 'vertical' }>(
  ({ className, direction = 'horizontal', ...props }, ref) => (
    <div ref={ref} data-panel-group-direction={direction} className={cn(styles.panelGroup, className)} {...props} />
  ),
)
ResizablePanelGroup.displayName = 'ResizablePanelGroup'

const ResizablePanel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={className} {...props} />,
)
ResizablePanel.displayName = 'ResizablePanel'

const ResizableHandle = ({ className, withHandle, ...props }: React.HTMLAttributes<HTMLDivElement> & { withHandle?: boolean }) => (
  <div className={cn(styles.handle, className)} {...props}>
    {withHandle && (
      <div className={styles.handleIcon}>
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="12" r="1" /><circle cx="9" cy="5" r="1" /><circle cx="9" cy="19" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="5" r="1" /><circle cx="15" cy="19" r="1" /></svg>
      </div>
    )}
  </div>
)
ResizableHandle.displayName = 'ResizableHandle'

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
