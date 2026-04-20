// Requires: npm install react-day-picker
// import { DayPicker } from 'react-day-picker'
import * as React from 'react'
import { cn } from '@/lib/utils'
import * as styles from './calendar.css'

// Placeholder until react-day-picker is installed
const Calendar = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(styles.root, styles.wrapper, className)} {...props}>
    <p style={{ fontSize: '0.875rem', color: 'gray' }}>
      Calendar: Install <code>react-day-picker</code> and implement DayPicker integration.
    </p>
  </div>
)
Calendar.displayName = 'Calendar'

export { Calendar }
