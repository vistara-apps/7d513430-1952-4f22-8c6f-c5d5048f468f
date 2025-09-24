'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Music, Zap, Leaf } from 'lucide-react'
import { CTAButton } from '@/components/ui/cta-button'
import { AssetCard } from '@/components/ui/asset-card'
import { VideoAsset } from '@/lib/types'
import { VideoAssetModel } from '@/lib/models/video-asset'

export default function RefinePage() {
  const router = useRouter()
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null)
  const [selectedTransitions, setSelectedTransitions] = useState<string[]>([])
  const [includeEcoTips, setIncludeEcoTips] = useState(true)
  const [musicAssets, setMusicAssets] = useState<VideoAsset[]>([])
  const [transitionAssets, setTransitionAssets] = useState<VideoAsset[]>([])

  // Load assets on component mount
  useState(() => {
    const loadAssets = async () => {
      const music = await VideoAssetModel.findByType('audio')
      const transitions = await VideoAssetModel.findByType('video')
      setMusicAssets(music)
      setTransitionAssets(transitions.slice(0, 6)) // Limit for demo
    }
    loadAssets()
  })

  const handleMusicSelect = (assetId: string) => {
    setSelectedMusic(assetId === selectedMusic ? null : assetId)
  }

  const handleTransitionSelect = (assetId: string) => {
    setSelectedTransitions(prev =>
      prev.includes(assetId)
        ? prev.filter(id => id !== assetId)
        : [...prev, assetId]
    )
  }

  const handleRegenerate = () => {
    // In a real app, this would trigger video regeneration
    router.push('/result')
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Refine Your Video
          </h1>
          <p className="text-text-secondary">
            Customize your travel video with music, transitions, and eco-friendly enhancements.
          </p>
        </div>

        {/* Music Selection */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
          <div className="flex items-center mb-6">
            <Music className="w-5 h-5 text-primary mr-2" />
            <h2 className="text-xl font-semibold text-text-primary">
              Choose Background Music
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {musicAssets.map((asset) => (
              <AssetCard
                key={asset.assetId}
                asset={asset}
                selected={selectedMusic === asset.assetId}
                onSelect={handleMusicSelect}
              />
            ))}
          </div>
        </div>

        {/* Transition Selection */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
          <div className="flex items-center mb-6">
            <Zap className="w-5 h-5 text-primary mr-2" />
            <h2 className="text-xl font-semibold text-text-primary">
              Select Transitions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {transitionAssets.map((asset) => (
              <AssetCard
                key={asset.assetId}
                asset={asset}
                selected={selectedTransitions.includes(asset.assetId)}
                onSelect={handleTransitionSelect}
              />
            ))}
          </div>
        </div>

        {/* Eco Tips Toggle */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Leaf className="w-5 h-5 text-primary mr-2" />
              <div>
                <h2 className="text-xl font-semibold text-text-primary">
                  Include Eco-Friendly Tips
                </h2>
                <p className="text-sm text-text-secondary">
                  Add suggestions for sustainable travel choices throughout your video
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={includeEcoTips}
                onChange={(e) => setIncludeEcoTips(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CTAButton
            variant="secondary"
            onClick={() => router.back()}
            size="lg"
          >
            Back to Preview
          </CTAButton>

          <CTAButton
            variant="primary"
            onClick={handleRegenerate}
            size="lg"
          >
            Regenerate Video
          </CTAButton>
        </div>
      </div>
    </div>
  )
}
