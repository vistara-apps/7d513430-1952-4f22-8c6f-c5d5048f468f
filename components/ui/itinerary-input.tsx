'use client'

import { useState } from 'react'
import { Plus, X, MapPin, Calendar, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTAButton } from './cta-button'

interface Destination {
  id: string
  name: string
  activities: string[]
  dates: {
    start: string
    end: string
  }
  transport: string
  accommodation: string
}

interface ItineraryInputProps {
  onItineraryChange: (itinerary: Destination[]) => void
  variant?: 'text' | 'structuredData'
  className?: string
}

export function ItineraryInput({
  onItineraryChange,
  variant = 'structuredData',
  className
}: ItineraryInputProps) {
  const [destinations, setDestinations] = useState<Destination[]>([
    {
      id: '1',
      name: '',
      activities: [''],
      dates: { start: '', end: '' },
      transport: '',
      accommodation: ''
    }
  ])

  const updateDestinations = (newDestinations: Destination[]) => {
    setDestinations(newDestinations)
    onItineraryChange(newDestinations)
  }

  const addDestination = () => {
    const newDestination: Destination = {
      id: Date.now().toString(),
      name: '',
      activities: [''],
      dates: { start: '', end: '' },
      transport: '',
      accommodation: ''
    }
    updateDestinations([...destinations, newDestination])
  }

  const removeDestination = (id: string) => {
    if (destinations.length > 1) {
      updateDestinations(destinations.filter(d => d.id !== id))
    }
  }

  const updateDestination = (id: string, updates: Partial<Destination>) => {
    updateDestinations(
      destinations.map(d => d.id === id ? { ...d, ...updates } : d)
    )
  }

  const addActivity = (destinationId: string) => {
    updateDestinations(
      destinations.map(d =>
        d.id === destinationId
          ? { ...d, activities: [...d.activities, ''] }
          : d
      )
    )
  }

  const updateActivity = (destinationId: string, activityIndex: number, activity: string) => {
    updateDestinations(
      destinations.map(d =>
        d.id === destinationId
          ? {
              ...d,
              activities: d.activities.map((a, i) => i === activityIndex ? activity : a)
            }
          : d
      )
    )
  }

  const removeActivity = (destinationId: string, activityIndex: number) => {
    updateDestinations(
      destinations.map(d =>
        d.id === destinationId
          ? {
              ...d,
              activities: d.activities.filter((_, i) => i !== activityIndex)
            }
          : d
      )
    )
  }

  if (variant === 'text') {
    return (
      <div className={cn('space-y-4', className)}>
        <div>
          <label className="block text-sm font-medium text-eco-text-primary mb-2">
            Travel Itinerary (Text Description)
          </label>
          <textarea
            className="w-full h-32 p-3 border border-eco-text-secondary/30 rounded-md bg-eco-surface text-eco-text-primary placeholder-eco-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-eco-primary"
            placeholder="Describe your travel plans, destinations, activities, and dates..."
            onChange={(e) => onItineraryChange([{ id: 'text', name: e.target.value } as any])}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-eco-text-primary">Travel Itinerary</h3>
        <CTAButton onClick={addDestination} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Destination
        </CTAButton>
      </div>

      <div className="space-y-4">
        {destinations.map((destination, index) => (
          <div key={destination.id} className="p-4 border border-eco-text-secondary/20 rounded-lg bg-eco-surface">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-eco-text-primary flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Destination {index + 1}
              </h4>
              {destinations.length > 1 && (
                <CTAButton
                  variant="icon"
                  size="sm"
                  onClick={() => removeDestination(destination.id)}
                >
                  <X className="h-4 w-4" />
                </CTAButton>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-eco-text-primary mb-1">
                  Destination Name
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-eco-text-secondary/30 rounded-md bg-white text-eco-text-primary placeholder-eco-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-eco-primary"
                  placeholder="e.g., Bali, Indonesia"
                  value={destination.name}
                  onChange={(e) => updateDestination(destination.id, { name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-eco-text-primary mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border border-eco-text-secondary/30 rounded-md bg-white text-eco-text-primary focus:outline-none focus:ring-2 focus:ring-eco-primary"
                    value={destination.dates.start}
                    onChange={(e) => updateDestination(destination.id, {
                      dates: { ...destination.dates, start: e.target.value }
                    })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-eco-text-primary mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border border-eco-text-secondary/30 rounded-md bg-white text-eco-text-primary focus:outline-none focus:ring-2 focus:ring-eco-primary"
                    value={destination.dates.end}
                    onChange={(e) => updateDestination(destination.id, {
                      dates: { ...destination.dates, end: e.target.value }
                    })}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-eco-text-primary mb-1">
                  Transportation
                </label>
                <select
                  className="w-full p-2 border border-eco-text-secondary/30 rounded-md bg-white text-eco-text-primary focus:outline-none focus:ring-2 focus:ring-eco-primary"
                  value={destination.transport}
                  onChange={(e) => updateDestination(destination.id, { transport: e.target.value })}
                >
                  <option value="">Select transport</option>
                  <option value="flight">Flight</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="car">Car</option>
                  <option value="boat">Boat</option>
                  <option value="walking">Walking/Hiking</option>
                  <option value="cycling">Cycling</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-eco-text-primary mb-1">
                  Accommodation
                </label>
                <select
                  className="w-full p-2 border border-eco-text-secondary/30 rounded-md bg-white text-eco-text-primary focus:outline-none focus:ring-2 focus:ring-eco-primary"
                  value={destination.accommodation}
                  onChange={(e) => updateDestination(destination.id, { accommodation: e.target.value })}
                >
                  <option value="">Select accommodation</option>
                  <option value="hotel">Hotel</option>
                  <option value="resort">Resort</option>
                  <option value="hostel">Hostel</option>
                  <option value="airbnb">Airbnb/Vacation Rental</option>
                  <option value="eco-lodge">Eco-Lodge</option>
                  <option value="camping">Camping</option>
                  <option value="homestay">Homestay</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-eco-text-primary">
                  Activities & Experiences
                </label>
                <CTAButton
                  variant="secondary"
                  size="sm"
                  onClick={() => addActivity(destination.id)}
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Add Activity
                </CTAButton>
              </div>
              <div className="space-y-2">
                {destination.activities.map((activity, activityIndex) => (
                  <div key={activityIndex} className="flex items-center space-x-2">
                    <input
                      type="text"
                      className="flex-1 p-2 border border-eco-text-secondary/30 rounded-md bg-white text-eco-text-primary placeholder-eco-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-eco-primary"
                      placeholder="e.g., Visit local market, Hiking in national park"
                      value={activity}
                      onChange={(e) => updateActivity(destination.id, activityIndex, e.target.value)}
                    />
                    {destination.activities.length > 1 && (
                      <CTAButton
                        variant="icon"
                        size="sm"
                        onClick={() => removeActivity(destination.id, activityIndex)}
                      >
                        <X className="h-3 w-3" />
                      </CTAButton>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

