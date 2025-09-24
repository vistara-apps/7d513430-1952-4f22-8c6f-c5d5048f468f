'use client'

import { useState } from 'react'
import { Plus, X, MapPin, Calendar, Car, Hotel } from 'lucide-react'
import { cn } from '@/lib/design-system'
import { CTAButton } from './cta-button'

interface ItineraryItem {
  id: string
  type: 'destination' | 'activity' | 'transport' | 'accommodation'
  title: string
  description?: string
  date?: string
  location?: string
}

interface ItineraryInputProps {
  onItineraryChange: (itinerary: ItineraryItem[]) => void
  variant?: 'text' | 'structuredData'
  className?: string
}

export function ItineraryInput({
  onItineraryChange,
  variant = 'structuredData',
  className,
}: ItineraryInputProps) {
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([])
  const [newItem, setNewItem] = useState<Partial<ItineraryItem>>({
    type: 'destination',
    title: '',
    description: '',
    date: '',
    location: '',
  })

  const addItem = () => {
    if (!newItem.title?.trim()) return

    const item: ItineraryItem = {
      id: Date.now().toString(),
      type: newItem.type as ItineraryItem['type'],
      title: newItem.title,
      description: newItem.description,
      date: newItem.date,
      location: newItem.location,
    }

    const updatedItinerary = [...itinerary, item]
    setItinerary(updatedItinerary)
    onItineraryChange(updatedItinerary)

    setNewItem({
      type: 'destination',
      title: '',
      description: '',
      date: '',
      location: '',
    })
  }

  const removeItem = (id: string) => {
    const updatedItinerary = itinerary.filter(item => item.id !== id)
    setItinerary(updatedItinerary)
    onItineraryChange(updatedItinerary)
  }

  const getIcon = (type: ItineraryItem['type']) => {
    switch (type) {
      case 'destination':
        return <MapPin className="w-4 h-4" />
      case 'activity':
        return <Calendar className="w-4 h-4" />
      case 'transport':
        return <Car className="w-4 h-4" />
      case 'accommodation':
        return <Hotel className="w-4 h-4" />
      default:
        return <MapPin className="w-4 h-4" />
    }
  }

  if (variant === 'text') {
    return (
      <div className={cn('space-y-4', className)}>
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Travel Itinerary (Text Description)
          </label>
          <textarea
            className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary min-h-32"
            placeholder="Describe your travel plans, destinations, activities, and timeline..."
            value={itinerary.map(item => `${item.type}: ${item.title}${item.location ? ` - ${item.location}` : ''}${item.date ? ` (${item.date})` : ''}`).join('\n')}
            onChange={(e) => {
              // Simple text parsing - in a real app, you'd want more sophisticated parsing
              const lines = e.target.value.split('\n').filter(line => line.trim())
              const parsedItems: ItineraryItem[] = lines.map((line, index) => ({
                id: `parsed-${index}`,
                type: 'destination',
                title: line,
              }))
              setItinerary(parsedItems)
              onItineraryChange(parsedItems)
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Add Itinerary Item</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Type
            </label>
            <select
              value={newItem.type}
              onChange={(e) => setNewItem({ ...newItem, type: e.target.value as ItineraryItem['type'] })}
              className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="destination">Destination</option>
              <option value="activity">Activity</option>
              <option value="transport">Transport</option>
              <option value="accommodation">Accommodation</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Title
            </label>
            <input
              type="text"
              value={newItem.title || ''}
              onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              placeholder="Enter title..."
              className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Location
            </label>
            <input
              type="text"
              value={newItem.location || ''}
              onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
              placeholder="City, Country"
              className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Date
            </label>
            <input
              type="date"
              value={newItem.date || ''}
              onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Description (Optional)
          </label>
          <textarea
            value={newItem.description || ''}
            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
            placeholder="Additional details..."
            className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary min-h-20"
          />
        </div>

        <CTAButton onClick={addItem} variant="primary" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </CTAButton>
      </div>

      {itinerary.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-text-primary mb-4">Your Itinerary</h4>
          <div className="space-y-3">
            {itinerary.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between bg-surface rounded-lg p-4 border border-border"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center text-primary">
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <h5 className="font-medium text-text-primary">{item.title}</h5>
                    {item.location && (
                      <p className="text-sm text-text-secondary">{item.location}</p>
                    )}
                    {item.date && (
                      <p className="text-sm text-text-secondary">{item.date}</p>
                    )}
                    {item.description && (
                      <p className="text-sm text-text-secondary mt-1">{item.description}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-text-secondary hover:text-destructive transition-colors ml-2"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

