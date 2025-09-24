// Core data types for EcoTravel Reels

export interface User {
  userId: string // Farcaster ID or wallet address
  walletAddress?: string
  createdAt: Date
}

export interface ProjectConfig {
  projectId: string
  userId: string
  photos: string[] // Array of photo URLs/identifiers
  itineraryData: ItineraryData
  selectedLayout: string
  customizationOptions: CustomizationOptions
  createdAt: Date
}

export interface ItineraryData {
  items: ItineraryItem[]
  ecoSuggestions?: EcoSuggestion[]
}

export interface ItineraryItem {
  id: string
  type: 'destination' | 'activity' | 'transport' | 'accommodation'
  title: string
  description?: string
  date?: string
  location?: string
}

export interface EcoSuggestion {
  id: string
  type: 'transport' | 'accommodation' | 'activity'
  originalChoice: string
  ecoAlternative: string
  reason: string
  savings?: {
    environmental: string
    financial?: number
  }
}

export interface CustomizationOptions {
  music?: string
  transitions?: string[]
  duration?: number // in seconds
  includeEcoTips?: boolean
}

export interface VideoAsset {
  assetId: string
  type: 'video' | 'image' | 'audio'
  url: string
  title: string
  tags: string[]
  license: string
  duration?: string // for video/audio
  thumbnailUrl?: string
}

export interface GeneratedVideo {
  videoId: string
  projectId: string
  userId: string
  videoUrl: string
  thumbnailUrl: string
  status: 'processing' | 'completed' | 'failed'
  createdAt: Date
  duration?: number
  size?: number // in bytes
}

// UI State Types
export interface VideoCreationState {
  step: 'upload' | 'itinerary' | 'layout' | 'customize' | 'generate' | 'result'
  files: File[]
  itinerary: ItineraryItem[]
  selectedLayout: string | null
  customization: CustomizationOptions
  isGenerating: boolean
  progress: number
  generatedVideo?: GeneratedVideo
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface VideoGenerationRequest {
  photos: string[]
  itinerary: ItineraryData
  layout: string
  customization: CustomizationOptions
}

export interface VideoGenerationResponse {
  videoId: string
  status: 'processing' | 'completed' | 'failed'
  estimatedDuration: number // in seconds
}

// Payment Types
export interface PaymentTier {
  id: string
  name: string
  duration: number // in seconds
  price: number
  features: string[]
}

export interface PaymentRequest {
  tierId: string
  videoId: string
  amount: number
}

export interface PaymentResponse {
  success: boolean
  transactionHash?: string
  error?: string
}

