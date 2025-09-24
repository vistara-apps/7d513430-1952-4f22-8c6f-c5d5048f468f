'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MediaUploader } from '@/components/ui/media-uploader'
import { ItineraryInput } from '@/components/ui/itinerary-input'
import { LayoutSelector } from '@/components/ui/layout-selector'
import { CTAButton } from '@/components/ui/cta-button'
import { ProgressIndicator } from '@/components/ui/progress-indicator'
import { LoadingOverlay } from '@/components/ui/loading-overlay'
import { VideoCreationState, ItineraryItem, CustomizationOptions } from '@/lib/types'

export default function CreatePage() {
  const router = useRouter()
  const [state, setState] = useState<VideoCreationState>({
    step: 'upload',
    files: [],
    itinerary: [],
    selectedLayout: null,
    customization: {},
    isGenerating: false,
    progress: 0,
  })

  const handleFilesSelected = (files: File[]) => {
    setState(prev => ({ ...prev, files }))
  }

  const handleItineraryChange = (itinerary: ItineraryItem[]) => {
    setState(prev => ({ ...prev, itinerary }))
  }

  const handleLayoutSelect = (layoutId: string) => {
    setState(prev => ({ ...prev, selectedLayout: layoutId }))
  }

  const handleCustomizationChange = (customization: CustomizationOptions) => {
    setState(prev => ({ ...prev, customization }))
  }

  const canProceedToNext = () => {
    switch (state.step) {
      case 'upload':
        return state.files.length > 0
      case 'itinerary':
        return state.itinerary.length > 0
      case 'layout':
        return state.selectedLayout !== null
      case 'customize':
        return true
      default:
        return false
    }
  }

  const nextStep = () => {
    if (!canProceedToNext()) return

    const steps: VideoCreationState['step'][] = ['upload', 'itinerary', 'layout', 'customize', 'generate']
    const currentIndex = steps.indexOf(state.step)
    if (currentIndex < steps.length - 1) {
      setState(prev => ({ ...prev, step: steps[currentIndex + 1] }))
    }
  }

  const prevStep = () => {
    const steps: VideoCreationState['step'][] = ['upload', 'itinerary', 'layout', 'customize', 'generate']
    const currentIndex = steps.indexOf(state.step)
    if (currentIndex > 0) {
      setState(prev => ({ ...prev, step: steps[currentIndex - 1] }))
    }
  }

  const generateVideo = async () => {
    setState(prev => ({ ...prev, isGenerating: true, step: 'generate' }))

    // Simulate video generation process
    for (let progress = 0; progress <= 100; progress += 10) {
      setState(prev => ({ ...prev, progress }))
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    // Navigate to result page
    router.push('/result')
  }

  const renderStepContent = () => {
    switch (state.step) {
      case 'upload':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Upload Your Travel Photos
              </h2>
              <p className="text-text-secondary">
                Start by uploading the photos from your eco-conscious travel adventure.
              </p>
            </div>
            <MediaUploader
              onFilesSelected={handleFilesSelected}
              variant="image"
              maxFiles={20}
              maxSize={10}
            />
          </div>
        )

      case 'itinerary':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Share Your Travel Itinerary
              </h2>
              <p className="text-text-secondary">
                Tell us about your destinations, activities, and sustainable choices.
              </p>
            </div>
            <ItineraryInput
              onItineraryChange={handleItineraryChange}
              variant="structuredData"
            />
          </div>
        )

      case 'layout':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Choose Your Video Style
              </h2>
              <p className="text-text-secondary">
                Select a layout that best captures your travel story.
              </p>
            </div>
            <LayoutSelector
              selectedLayout={state.selectedLayout}
              onLayoutSelect={handleLayoutSelect}
              variant="grid"
            />
          </div>
        )

      case 'customize':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Customize Your Video
              </h2>
              <p className="text-text-secondary">
                Add your personal touch with music and special effects.
              </p>
            </div>
            {/* Placeholder for customization options */}
            <div className="bg-surface rounded-lg p-6">
              <p className="text-text-secondary">Customization options coming soon...</p>
            </div>
          </div>
        )

      case 'generate':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Generating Your EcoTravel Video
              </h2>
              <p className="text-text-secondary">
                We're crafting your personalized travel video with sustainable themes.
              </p>
            </div>
            <div className="flex justify-center">
              <ProgressIndicator
                progress={state.progress}
                variant="circular"
                size="lg"
                showLabel
                label="Processing your travel memories..."
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const getStepTitle = () => {
    const titles = {
      upload: 'Upload Photos',
      itinerary: 'Travel Itinerary',
      layout: 'Choose Layout',
      customize: 'Customize',
      generate: 'Generate Video',
    }
    return titles[state.step] || ''
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-text-primary">
              Create Your EcoTravel Video
            </h1>
            <span className="text-sm text-text-secondary">
              Step {['upload', 'itinerary', 'layout', 'customize', 'generate'].indexOf(state.step) + 1} of 5
            </span>
          </div>
          <ProgressIndicator
            progress={((['upload', 'itinerary', 'layout', 'customize', 'generate'].indexOf(state.step) + 1) / 5) * 100}
            variant="linear"
          />
        </div>

        {/* Step Content */}
        <div className="bg-surface rounded-lg shadow-card p-8 mb-8">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        {state.step !== 'generate' && (
          <div className="flex justify-between">
            <CTAButton
              variant="secondary"
              onClick={prevStep}
              disabled={state.step === 'upload'}
            >
              Previous
            </CTAButton>

            {state.step === 'customize' ? (
              <CTAButton
                variant="primary"
                onClick={generateVideo}
                disabled={!canProceedToNext()}
              >
                Generate Video
              </CTAButton>
            ) : (
              <CTAButton
                variant="primary"
                onClick={nextStep}
                disabled={!canProceedToNext()}
              >
                Next: {getStepTitle()}
                </CTAButton>
            )}
          </div>
        )}
      </div>

      <LoadingOverlay
        isVisible={state.isGenerating}
        message="Creating your eco-travel video..."
        progress={state.progress}
      />
    </div>
  )
}
