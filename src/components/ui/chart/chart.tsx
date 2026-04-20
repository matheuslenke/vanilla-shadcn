// Requires: npm install recharts
import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './chart.css'

export interface ChartConfig {
  [key: string]: {
    label?: React.ReactNode
    color?: string
  }
}

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config: ChartConfig
}

const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  ({ className, children, config, style, ...props }, ref) => {
    const cssVars = Object.entries(config).reduce<Record<string, string>>((acc, [key, val]) => {
      if (val.color) acc[`--color-${key}`] = val.color
      return acc
    }, {})
    return (
      <div
        ref={ref}
        className={cn(styles.wrapper, className)}
        style={{ ...cssVars, ...style } as React.CSSProperties}
        {...props}
      >
        <div className={styles.container}>
          {children}
        </div>
      </div>
    )
  }
)
ChartContainer.displayName = 'ChartContainer'

export { ChartContainer }
