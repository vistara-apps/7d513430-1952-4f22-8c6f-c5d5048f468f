'use client'

import { cn } from '@/lib/design-system'

interface ProgressIndicatorProps {
  progress: number // 0-100
  variant?: 'circular' | 'linear'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  label?: string
  className?: string
}

export function ProgressIndicator({
  progress,
  variant = 'linear',
  size = 'md',
  showLabel = false,
  label,
  className,
}: ProgressIndicatorProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress))

  if (variant === 'circular') {
    const sizeClasses = {
      sm: 'w-8 h-8',
      md: 'w-12 h-12',
      lg: 'w-16 h-16',
    }

    const strokeWidth = size === 'sm' ? 2 : size === 'md' ? 3 : 4
    const radius = size === 'sm' ? 14 : size === 'md' ? 21 : 30
    const circumference = 2 * Math.PI * radius
    const strokeDasharray = circumference
    const strokeDashoffset = circumference - (clampedProgress / 100) * circumference

    return (
      <div className={cn('flex flex-col items-center space-y-2', className)}>
        <div className="relative">
          <svg
            className={cn(sizeClasses[size])}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-border"
              fill="none"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-primary"
              fill="none"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform="rotate(-90 24 24)"
            />
          </svg>
          {showLabel && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-medium text-text-primary">
                {Math.round(clampedProgress)}%
              </span>
            </div>
          )}
        </div>
        {label && <p className="text-sm text-text-secondary text-center">{label}</p>}
      </div>
    )
  }

  // Linear variant
  const heightClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  }

  return (
    <div className={cn('space-y-2', className)}>
      <div className="w-full bg-border rounded-full overflow-hidden">
        <div
          className={cn(
            'bg-primary transition-all duration-300 ease-out rounded-full',
            heightClasses[size]
          )}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between items-center">
          {label && <p className="text-sm text-text-secondary">{label}</p>}
          <p className="text-sm text-text-primary font-medium">
            {Math.round(clampedProgress)}%
          </p>
        </div>
      )}
    </div>
  )
}

