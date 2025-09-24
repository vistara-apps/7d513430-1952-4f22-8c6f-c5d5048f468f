'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/design-system'

interface AppShellProps {
  children: ReactNode
  variant?: 'default' | 'glass'
  className?: string
}

export function AppShell({ children, variant = 'default', className }: AppShellProps) {
  return (
    <div
      className={cn(
        'min-h-screen',
        variant === 'glass' && 'backdrop-blur-md bg-bg/80',
        variant === 'default' && 'bg-bg',
        className
      )}
    >
      {children}
    </div>
  )
}

