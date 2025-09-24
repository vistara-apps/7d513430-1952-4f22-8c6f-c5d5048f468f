'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/design-system'
import { ProgressIndicator } from './progress-indicator'

interface LoadingOverlayProps {
  isVisible: boolean
  children?: ReactNode
  message?: string
  progress?: number
  variant?: 'default'
  className?: string
}

export function LoadingOverlay({
  isVisible,
  children,
  message = 'Loading...',
  progress,
  variant = 'default',
  className,
}: LoadingOverlayProps) {
  if (!isVisible) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm',
        className
      )}
    >
      <div className="bg-surface rounded-lg p-8 max-w-sm mx-4 text-center shadow-card">
        <div className="flex flex-col items-center space-y-4">
          {progress !== undefined ? (
            <ProgressIndicator
              progress={progress}
              variant="circular"
              size="lg"
              showLabel
            />
          ) : (
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          )}

          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {message}
            </h3>
            {children && (
              <div className="text-sm text-text-secondary">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

