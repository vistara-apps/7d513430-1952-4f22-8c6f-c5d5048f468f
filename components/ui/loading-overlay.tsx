'use client'

import { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingOverlayProps {
  isVisible: boolean
  children?: ReactNode
  message?: string
  variant?: 'default'
  className?: string
}

export function LoadingOverlay({
  isVisible,
  children,
  message = 'Loading...',
  variant = 'default',
  className
}: LoadingOverlayProps) {
  if (!isVisible) return <>{children}</>

  return (
    <div className={cn('relative', className)}>
      {children}
      <div className="absolute inset-0 bg-eco-bg/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-eco-surface rounded-lg p-6 shadow-lg border border-eco-text-secondary/20 max-w-sm w-full mx-4">
          <div className="flex flex-col items-center space-y-4">
            <Loader2 className="h-8 w-8 text-eco-primary animate-spin" />
            <p className="text-eco-text-primary font-medium text-center">
              {message}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

