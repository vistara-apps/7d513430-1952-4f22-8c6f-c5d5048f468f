'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'glass'
}

export function AppShell({ children, className, variant = 'default' }: AppShellProps) {
  return (
    <div
      className={cn(
        'min-h-screen',
        variant === 'glass' && 'glass-effect',
        className
      )}
    >
      <div className="container mx-auto max-w-4xl px-4 py-8">
        {children}
      </div>
    </div>
  )
}

