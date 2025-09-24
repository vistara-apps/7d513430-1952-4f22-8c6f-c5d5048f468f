'use client'

import { cn } from '@/lib/design-system'

interface LayoutOption {
  id: string
  name: string
  description: string
  preview: string // URL or component for preview
}

interface LayoutSelectorProps {
  selectedLayout: string | null
  onLayoutSelect: (layoutId: string) => void
  variant?: 'grid' | 'carousel' | 'timeline'
  className?: string
}

const layoutOptions: LayoutOption[] = [
  {
    id: 'highlight-reel',
    name: 'Highlight Reel',
    description: 'Fast-paced montage of your best moments',
    preview: '/layouts/highlight-reel.svg',
  },
  {
    id: 'day-by-day',
    name: 'Day by Day',
    description: 'Chronological journey through your trip',
    preview: '/layouts/day-by-day.svg',
  },
  {
    id: 'destination-showcase',
    name: 'Destination Showcase',
    description: 'Focus on locations and landmarks',
    preview: '/layouts/destination-showcase.svg',
  },
  {
    id: 'eco-journey',
    name: 'Eco Journey',
    description: 'Highlight sustainable travel choices',
    preview: '/layouts/eco-journey.svg',
  },
]

export function LayoutSelector({
  selectedLayout,
  onLayoutSelect,
  variant = 'grid',
  className,
}: LayoutSelectorProps) {
  if (variant === 'carousel') {
    return (
      <div className={cn('space-y-4', className)}>
        <h3 className="text-lg font-semibold text-text-primary">Choose Video Layout</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {layoutOptions.map((layout) => (
            <div
              key={layout.id}
              className={cn(
                'flex-shrink-0 w-64 p-4 rounded-lg border-2 cursor-pointer transition-all',
                selectedLayout === layout.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              )}
              onClick={() => onLayoutSelect(layout.id)}
            >
              <div className="aspect-video bg-surface rounded mb-3 flex items-center justify-center">
                <div className="text-4xl">🎬</div> {/* Placeholder for preview */}
              </div>
              <h4 className="font-medium text-text-primary">{layout.name}</h4>
              <p className="text-sm text-text-secondary mt-1">{layout.description}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'timeline') {
    return (
      <div className={cn('space-y-4', className)}>
        <h3 className="text-lg font-semibold text-text-primary">Choose Video Layout</h3>
        <div className="space-y-3">
          {layoutOptions.map((layout, index) => (
            <div
              key={layout.id}
              className={cn(
                'flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all',
                selectedLayout === layout.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              )}
              onClick={() => onLayoutSelect(layout.id)}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white text-sm font-medium">
                {index + 1}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-text-primary">{layout.name}</h4>
                <p className="text-sm text-text-secondary">{layout.description}</p>
              </div>
              <div className="w-16 h-12 bg-surface rounded flex items-center justify-center">
                <div className="text-lg">🎬</div> {/* Placeholder for preview */}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Default grid variant
  return (
    <div className={cn('space-y-4', className)}>
      <h3 className="text-lg font-semibold text-text-primary">Choose Video Layout</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {layoutOptions.map((layout) => (
          <div
            key={layout.id}
            className={cn(
              'p-4 rounded-lg border-2 cursor-pointer transition-all',
              selectedLayout === layout.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            )}
            onClick={() => onLayoutSelect(layout.id)}
          >
            <div className="aspect-video bg-surface rounded mb-3 flex items-center justify-center">
              <div className="text-4xl">🎬</div> {/* Placeholder for preview */}
            </div>
            <h4 className="font-medium text-text-primary">{layout.name}</h4>
            <p className="text-sm text-text-secondary mt-1">{layout.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

