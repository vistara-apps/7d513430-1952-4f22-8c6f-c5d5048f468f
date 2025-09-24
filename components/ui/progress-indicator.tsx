'use client'

import { cn } from '@/lib/utils'
import { Progress } from '@radix-ui/react-progress'

interface ProgressIndicatorProps {
  progress: number
  variant?: 'circular' | 'linear'
  className?: string
  showLabel?: boolean
  label?: string
}

export function ProgressIndicator({
  progress,
  variant = 'linear',
  className,
  showLabel = false,
  label
}: ProgressIndicatorProps) {
  if (variant === 'circular') {
    return (
      <div className={cn('flex items-center space-x-2', className)}>
        <div className="relative h-8 w-8">
          <svg className="h-8 w-8 transform -rotate-90" viewBox="0 0 32 32">
            <circle
              cx="16"
              cy="16"
              r="14"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              className="text-eco-text-secondary/20"
            />
            <circle
              cx="16"
              cy="16"
              r="14"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 14}`}
              strokeDashoffset={`${2 * Math.PI * 14 * (1 - progress / 100)}`}
              className="text-eco-primary transition-all duration-300"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium text-eco-text-primary">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
        {showLabel && label && (
          <span className="text-sm text-eco-text-secondary">{label}</span>
        )}
      </div>
    )
  }

  return (
    <div className={cn('space-y-2', className)}>
      <Progress value={progress} className="h-2" />
      {showLabel && (
        <div className="flex justify-between text-sm">
          <span className="text-eco-text-secondary">{label}</span>
          <span className="text-eco-text-primary font-medium">
            {Math.round(progress)}%
          </span>
        </div>
      )}
    </div>
  )
}

