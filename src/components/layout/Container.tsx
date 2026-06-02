import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

/** Centered page container with consistent max width and responsive gutters. */
export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6', className)}>
      {children}
    </div>
  )
}
