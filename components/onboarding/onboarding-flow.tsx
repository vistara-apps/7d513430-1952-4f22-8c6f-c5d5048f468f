'use client'

import { useState } from 'react'
import { AppShell } from '@/components/ui/app-shell'
import { MediaUploader } from '@/components/ui/media-uploader'
import { ItineraryInput } from '@/components/ui/itinerary-input'
import { LayoutSelector } from '@/components/ui/layout-selector'
import { CTAButton } from '@/components/ui/cta-button'
import { ProgressIndicator } from '@/components/ui/progress-indicator'
import { LoadingOverlay } from '@/components/ui/loading-overlay'
import { Camera, MapPin, Layout, Play } from 'lucide-react'

type Step = 'upload' | 'itinerary' | 'layout' | 'generate'

interface ProjectData {
  photos: File[]
  itinerary: any[]
  selectedLayout: string
}

export function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState<Step>('upload')
  const [projectData, setProjectData] = useState<ProjectData>({
    photos: [],
    itinerary: [],
    selectedLayout: 'highlight-reel'
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const steps = [
    { id: 'upload', label: 'Upload Photos', icon: Camera },
    { id: 'itinerary', label: 'Travel Details', icon: MapPin },
    { id: 'layout', label: 'Choose Style', icon: Layout },
    { id: 'generate', label: 'Create Video', icon: Play }
  ]

  const currentStepIndex = steps.findIndex(step => step.id === currentStep)

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id as Step)
    }
  }

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id as Step)
    }
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    // TODO: Implement video generation API call
    setTimeout(() => {
      setIsGenerating(false)
      setCurrentStep('generate')
    }, 3000)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'upload':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-eco-text-primary mb-2">
                Welcome to EcoTravel Reels
              </h1>
              <p className="text-xl text-eco-text-secondary">
                Craft stunning eco-conscious travel videos effortlessly
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold text-eco-text-primary mb-4">
                Start by uploading your travel photos
              </h2>
              <MediaUploader
                onFilesSelected={(files) => setProjectData(prev => ({ ...prev, photos: files }))}
                maxFiles={20}
              />
            </div>
          </div>
        )

      case 'itinerary':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-eco-text-primary mb-2">
                Tell us about your journey
              </h2>
              <p className="text-eco-text-secondary">
                Share your travel itinerary to create a personalized eco-travel story
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <ItineraryInput
                onItineraryChange={(itinerary) => setProjectData(prev => ({ ...prev, itinerary }))}
              />
            </div>
          </div>
        )

      case 'layout':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-eco-text-primary mb-2">
                Choose your video style
              </h2>
              <p className="text-eco-text-secondary">
                Select a layout that best captures your travel story
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <LayoutSelector
                onLayoutSelect={(layout) => setProjectData(prev => ({ ...prev, selectedLayout: layout }))}
                selectedLayout={projectData.selectedLayout}
                variant="grid"
              />
            </div>
          </div>
        )

      case 'generate':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-eco-text-primary mb-2">
                Your EcoTravel Video is Ready!
              </h2>
              <p className="text-eco-text-secondary">
                Here's your personalized travel video with eco-conscious storytelling
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="aspect-video bg-eco-text-secondary/10 rounded-lg flex items-center justify-center mb-6">
                <div className="text-center">
                  <Play className="h-16 w-16 text-eco-text-secondary mx-auto mb-4" />
                  <p className="text-eco-text-primary font-medium">Video Preview</p>
                  <p className="text-sm text-eco-text-secondary">Your generated video will appear here</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <CTAButton className="flex-1">
                  Download Video ($1)
                </CTAButton>
                <CTAButton variant="secondary" className="flex-1">
                  Share on Farcaster
                </CTAButton>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 'upload':
        return projectData.photos.length > 0
      case 'itinerary':
        return projectData.itinerary.length > 0
      case 'layout':
        return true
      default:
        return false
    }
  }

  return (
    <AppShell>
      <LoadingOverlay
        isVisible={isGenerating}
        message="Creating your eco-travel video..."
      >
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === currentStepIndex
              const isCompleted = index < currentStepIndex

              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2
                    ${isCompleted
                      ? 'bg-eco-primary border-eco-primary text-white'
                      : isActive
                        ? 'border-eco-primary text-eco-primary'
                        : 'border-eco-text-secondary/30 text-eco-text-secondary'
                    }
                  `}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`
                    ml-2 text-sm font-medium
                    ${isActive ? 'text-eco-text-primary' : 'text-eco-text-secondary'}
                  `}>
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`
                      w-12 h-0.5 mx-4
                      ${isCompleted ? 'bg-eco-primary' : 'bg-eco-text-secondary/20'}
                    `} />
                  )}
                </div>
              )
            })}
          </div>

          <ProgressIndicator
            progress={(currentStepIndex + 1) / steps.length * 100}
            variant="linear"
            showLabel
            label={`Step ${currentStepIndex + 1} of ${steps.length}`}
          />
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <CTAButton
            variant="secondary"
            onClick={handleBack}
            disabled={currentStepIndex === 0}
          >
            Back
          </CTAButton>

          <div className="flex space-x-4">
            {currentStep === 'layout' ? (
              <CTAButton
                onClick={handleGenerate}
                disabled={!canProceed()}
                loading={isGenerating}
              >
                Generate Video
              </CTAButton>
            ) : currentStep !== 'generate' ? (
              <CTAButton
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </CTAButton>
            ) : null}
          </div>
        </div>
      </LoadingOverlay>
    </AppShell>
  )
}

