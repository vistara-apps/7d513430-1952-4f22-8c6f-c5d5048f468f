'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Download, Share2, RefreshCw, CheckCircle } from 'lucide-react'
import { CTAButton } from '@/components/ui/cta-button'
import { GeneratedVideo } from '@/lib/types'

export default function ResultPage() {
  const [video] = useState<GeneratedVideo>({
    videoId: 'demo-video-001',
    projectId: 'demo-project-001',
    userId: 'demo-user-001',
    videoUrl: '/demo-video.mp4', // Placeholder
    thumbnailUrl: '/demo-thumbnail.jpg', // Placeholder
    status: 'completed',
    createdAt: new Date(),
    duration: 60,
    size: 1024000,
  })

  const handleDownload = () => {
    // In a real app, this would trigger a download
    console.log('Downloading video:', video.videoUrl)
  }

  const handleShare = () => {
    // In a real app, this would open sharing options
    console.log('Sharing video')
  }

  const handleCreateNew = () => {
    // Navigate back to create page
    window.location.href = '/create'
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Your EcoTravel Video is Ready!
          </h1>
          <p className="text-text-secondary">
            Congratulations! Your personalized travel video has been created with sustainable themes.
          </p>
        </div>

        {/* Video Preview */}
        <div className="bg-surface rounded-lg shadow-card overflow-hidden mb-8">
          <div className="aspect-video bg-gray-200 flex items-center justify-center">
            {/* Placeholder for video player */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Play className="w-8 h-8 text-primary" />
              </div>
              <p className="text-text-secondary">Video Preview</p>
              <p className="text-sm text-text-secondary mt-1">
                Duration: {Math.floor(video.duration! / 60)}:{(video.duration! % 60).toString().padStart(2, '0')}
              </p>
            </div>
          </div>

          {/* Video Info */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-text-primary">
                  Your EcoTravel Reel
                </h3>
                <p className="text-sm text-text-secondary">
                  Created on {video.createdAt.toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-secondary">File Size</p>
                <p className="font-medium text-text-primary">
                  {(video.size! / 1024 / 1024).toFixed(1)} MB
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <CTAButton
                variant="primary"
                onClick={handleDownload}
                className="flex-1"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Video
              </CTAButton>

              <CTAButton
                variant="secondary"
                onClick={handleShare}
                className="flex-1"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share on Farcaster
              </CTAButton>
            </div>
          </div>
        </div>

        {/* Eco Impact Summary */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            🌱 Your Eco Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">12</div>
              <p className="text-sm text-text-secondary">Sustainable Activities Highlighted</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">8</div>
              <p className="text-sm text-text-secondary">Eco-Friendly Tips Included</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">25</div>
              <p className="text-sm text-text-secondary">People Reached with Your Story</p>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            What would you like to do next?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <CTAButton variant="primary" size="lg">
                <RefreshCw className="w-4 h-4 mr-2" />
                Create Another Video
              </CTAButton>
            </Link>

            <CTAButton variant="secondary" size="lg">
              View My Videos
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  )
}

// Missing import
function Play(props: any) {
  return (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z"/>
    </svg>
  )
}
