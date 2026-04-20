import * as React from 'react'
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { cn } from '@/lib/utils'
import * as styles from './slider.css'

const Slider = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseSlider.Root>
>(({ className, ...props }, ref) => (
  <BaseSlider.Root ref={ref} className={cn(styles.root, className)} {...props}>
    <BaseSlider.Control>
      <BaseSlider.Track className={styles.track}>
        <BaseSlider.Indicator className={styles.range} />
        <BaseSlider.Thumb className={styles.thumb} />
      </BaseSlider.Track>
    </BaseSlider.Control>
  </BaseSlider.Root>
))
Slider.displayName = 'Slider'

export { Slider }
