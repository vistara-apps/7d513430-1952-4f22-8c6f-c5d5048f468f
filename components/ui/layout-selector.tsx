'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Play, Grid, List, Calendar } from 'lucide-react'

interface LayoutOption {
  id: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  preview: string
}

interface LayoutSelectorProps {
  onLayoutSelect: (layoutId: string) => void
  selectedLayout?: string
  variant?: 'grid' | 'carousel' | 'timeline'
  className?: string
}

const layoutOptions: LayoutOption[] = [
  {
    id: 'highlight-reel',
    name: 'Highlight Reel',
    description: 'Fast-paced montage of your best moments',
    icon: Play,
    preview: '🎬'
  },
  {
    id: 'day-by-day',
    name: 'Day by Day',
    description: 'Chronological journey through your trip',
    icon: Calendar,
    preview: '📅'
  },
  {
    id: 'grid-mosaic',
    name: 'Grid Mosaic',
    description: 'Beautiful grid layout showcasing all photos',
    icon: Grid,
    preview: '🔲'
  },
  {
    id: 'story-timeline',
    name: 'Story Timeline',
    description: 'Narrative flow with text overlays',
    icon: List,
    preview: '📖'
  }
]

export function LayoutSelector({
  onLayoutSelect,
  selectedLayout,
  variant = 'grid',
  className
}: LayoutSelectorProps) {
  const [selected, setSelected] = useState(selectedLayout || layoutOptions[0].id)

  const handleSelect = (layoutId: string) => {
    setSelected(layoutId)
    onLayoutSelect(layoutId)
  }

  if (variant === 'carousel') {
    return (
      <div className={cn('space-y-4', className)}>
        <h3 className="text-lg font-semibold text-eco-text-primary">Choose Your Video Style</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {layoutOptions.map((layout) => {
            const Icon = layout.icon
            return (
              <button
                key={layout.id}
                onClick={() => handleSelect(layout.id)}
                className={cn(
                  'flex-shrink-0 w-48 p-4 rounded-lg border-2 transition-all',
                  selected === layout.id
                    ? 'border-eco-primary bg-eco-primary/5'
                    : 'border-eco-text-secondary/20 hover:border-eco-primary/50'
                )}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{layout.preview}</div>
                  <Icon className="h-6 w-6 mx-auto mb-2 text-eco-text-primary" />
                  <h4 className="font-medium text-eco-text-primary">{layout.name}</h4>
                  <p className="text-xs text-eco-text-secondary mt-1">{layout.description}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  if (variant === 'timeline') {
    return (
      <div className={cn('space-y-4', className)}>
        <h3 className="text-lg font-semibold text-eco-text-primary">Video Layout Options</h3>
        <div className="space-y-3">
          {layoutOptions.map((layout, index) => {
            const Icon = layout.icon
            return (
              <div key={layout.id} className="relative">
                {index < layoutOptions.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-8 bg-eco-text-secondary/20" />
                )}
                <button
                  onClick={() => handleSelect(layout.id)}
                  className={cn(
                    'w-full flex items-start space-x-4 p-4 rounded-lg border transition-all',
                    selected === layout.id
                      ? 'border-eco-primary bg-eco-primary/5'
                      : 'border-eco-text-secondary/20 hover:border-eco-primary/50'
                  )}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-eco-surface border-2 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-eco-text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-medium text-eco-text-primary">{layout.name}</h4>
                    <p className="text-sm text-eco-text-secondary">{layout.description}</p>
                  </div>
                  <div className="text-2xl">{layout.preview}</div>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // Default grid variant
  return (
    <div className={cn('space-y-4', className)}>
      <h3 className="text-lg font-semibold text-eco-text-primary">Select Video Layout</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {layoutOptions.map((layout) => {
          const Icon = layout.icon
          return (
            <button
              key={layout.id}
              onClick={() => handleSelect(layout.id)}
              className={cn(
                'p-6 rounded-lg border-2 transition-all text-left',
                selected === layout.id
                  ? 'border-eco-primary bg-eco-primary/5'
                  : 'border-eco-text-secondary/20 hover:border-eco-primary/50'
              )}
            >
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{layout.preview}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon className="h-5 w-5 text-eco-text-primary" />
                    <h4 className="font-medium text-eco-text-primary">{layout.name}</h4>
                  </div>
                  <p className="text-sm text-eco-text-secondary">{layout.description}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

