'use client'

import { cn } from '@/lib/design-system'
import { Image as ImageIcon, Video, Music, Check } from 'lucide-react'

interface AssetCardProps {
  asset: {
    id: string
    type: 'image' | 'video' | 'audio'
    url: string
    title: string
    tags?: string[]
    duration?: string
  }
  selected?: boolean
  onSelect?: (assetId: string) => void
  variant?: 'image' | 'video' | 'audio'
  className?: string
}

export function AssetCard({
  asset,
  selected = false,
  onSelect,
  variant,
  className,
}: AssetCardProps) {
  const getIcon = () => {
    switch (asset.type) {
      case 'image':
        return <ImageIcon className="w-6 h-6" />
      case 'video':
        return <Video className="w-6 h-6" />
      case 'audio':
        return <Music className="w-6 h-6" />
      default:
        return <ImageIcon className="w-6 h-6" />
    }
  }

  const handleClick = () => {
    if (onSelect) {
      onSelect(asset.id)
    }
  }

  return (
    <div
      className={cn(
        'relative bg-surface rounded-lg border-2 overflow-hidden cursor-pointer transition-all hover:shadow-card',
        selected ? 'border-primary ring-2 ring-primary/20' : 'border-border',
        onSelect && 'hover:border-primary/50',
        className
      )}
      onClick={handleClick}
    >
      {/* Asset Preview */}
      <div className="aspect-video bg-surface flex items-center justify-center relative">
        {asset.type === 'image' ? (
          <img
            src={asset.url}
            alt={asset.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center space-y-2 text-text-secondary">
            {getIcon()}
            <span className="text-sm font-medium">{asset.type.toUpperCase()}</span>
          </div>
        )}

        {/* Selection Indicator */}
        {selected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}

        {/* Duration Badge for Video/Audio */}
        {asset.duration && (
          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
            {asset.duration}
          </div>
        )}
      </div>

      {/* Asset Info */}
      <div className="p-3">
        <h4 className="font-medium text-text-primary text-sm truncate">
          {asset.title}
        </h4>

        {/* Tags */}
        {asset.tags && asset.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {asset.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
              >
                {tag}
              </span>
            ))}
            {asset.tags.length > 3 && (
              <span className="text-xs text-text-secondary">
                +{asset.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

