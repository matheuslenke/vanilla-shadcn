import clsx, { type ClassValue } from 'clsx'

// No tailwind-merge needed — vanilla-extract classes don't conflict
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
