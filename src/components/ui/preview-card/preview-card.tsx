import * as React from 'react'
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import { cn } from '@/lib/utils'
import * as styles from './preview-card.css'

const PreviewCard = BasePreviewCard.Root
const PreviewCardTrigger = BasePreviewCard.Trigger

const PreviewCardContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BasePreviewCard.Popup>
>(({ className, ...props }, ref) => (
  <BasePreviewCard.Portal>
    <BasePreviewCard.Positioner>
      <BasePreviewCard.Popup ref={ref} className={cn(styles.popup, className)} {...props} />
    </BasePreviewCard.Positioner>
  </BasePreviewCard.Portal>
))
PreviewCardContent.displayName = 'PreviewCardContent'

export { PreviewCard, PreviewCardTrigger, PreviewCardContent }
