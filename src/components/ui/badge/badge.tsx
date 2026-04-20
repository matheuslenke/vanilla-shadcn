import * as React from 'react'
import { cn } from '@/lib/utils'
import { badgeRecipe, type BadgeVariants } from './badge.css'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, NonNullable<BadgeVariants> {}

const Badge = ({ className, variant, ...props }: BadgeProps) => (
  <div className={cn(badgeRecipe({ variant }), className)} {...props} />
)

export { Badge }
