'use client'

import { useState } from 'react'
import { Play, Image as ImageIcon, Music, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTAButton } from './cta-button'

interface AssetCardProps {
  asset: {
    assetId: string
    type: 'video' | 'image' | 'audio'
    url: string
    tags: string[]
    license: string
  }
  variant?: 'image' | 'video' | 'audio'
  selected?: boolean
  onSelect?: (assetId: string) => void
  className?: string
}

export function AssetCard({
  asset,
  variant,
  selected = false,
  onSelect,
  className
}: AssetCardProps) {
  const [isLoading, setIsLoading] = useState(true)

  const getIcon = () => {
    switch (asset.type) {
      case 'video':
        return <Play className="h-6 w-6" />
      case 'audio':
        return <Music className="h-6 w-6" />
      default:
        return <ImageIcon className="h-6 w-6" />
    }
  }

  const handleClick = () => {
    onSelect?.(asset.assetId)
  }

  return (
    <div
      className={cn(
        'relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all',
        selected
          ? 'border-eco-primary ring-2 ring-eco-primary/20'
          : 'border-eco-text-secondary/20 hover:border-eco-primary/50',
        className
      )}
      onClick={handleClick}
    >
      {/* Asset Preview */}
      <div className="aspect-video bg-eco-text-secondary/10 relative">
        {asset.type === 'image' && (
          <>
            <img
              src={asset.url}
              alt="Asset preview"
              className={cn(
                'w-full h-full object-cover transition-opacity',
                isLoading ? 'opacity-0' : 'opacity-100'
              )}
              onLoad={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
            />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="h-8 w-8 text-eco-text-secondary" />
              </div>
            )}
          </>
        )}

        {asset.type === 'video' && (
          <div className="w-full h-full bg-eco-text-secondary/10 flex items-center justify-center">
            <div className="text-center">
              <Play className="h-12 w-12 text-eco-text-secondary mx-auto mb-2" />
              <span className="text-sm text-eco-text-secondary">Video</span>
            </div>
          </div>
        )}

        {asset.type === 'audio' && (
          <div className="w-full h-full bg-eco-text-secondary/10 flex items-center justify-center">
            <div className="text-center">
              <Music className="h-12 w-12 text-eco-text-secondary mx-auto mb-2" />
              <span className="text-sm text-eco-text-secondary">Audio</span>
            </div>
          </div>
        )}

        {/* Selection Indicator */}
        {selected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-eco-primary rounded-full flex items-center justify-center">
            <Check className="h-4 w-4 text-white" />
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            {getIcon()}
          </div>
        </div>
      </div>

      {/* Asset Info */}
      <div className="p-3 bg-eco-surface">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-eco-text-primary capitalize">
            {asset.type}
          </span>
          <span className="text-xs text-eco-text-secondary">
            {asset.license}
          </span>
        </div>

        {/* Tags */}
        {asset.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {asset.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-eco-primary/10 text-eco-primary rounded-full"
              >
                {tag}
              </span>
            ))}
            {asset.tags.length > 3 && (
              <span className="px-2 py-1 text-xs text-eco-text-secondary">
                +{asset.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

