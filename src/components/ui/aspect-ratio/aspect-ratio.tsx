import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './aspect-ratio.css'

interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number
}

const AspectRatio = ({ ratio = 1, className, style, ...props }: AspectRatioProps) => (
  <div
    style={{ paddingBottom: `${100 / ratio}%`, ...style }}
    className={cn(styles.root, className)}
    {...props}
  />
)

export { AspectRatio }
