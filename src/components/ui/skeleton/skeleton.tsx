import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './skeleton.css'

const Skeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(styles.root, className)} {...props} />
)

export { Skeleton }
