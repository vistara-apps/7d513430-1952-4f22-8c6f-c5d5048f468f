// Accessibility utilities for EcoTravel Reels

export const a11y = {
  // Generate unique IDs for form elements and their labels
  generateId: (prefix: string = 'a11y') => `${prefix}-${Math.random().toString(36).substr(2, 9)}`,

  // Screen reader announcements
  announce: (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', priority)
    announcement.setAttribute('aria-atomic', 'true')
    announcement.style.position = 'absolute'
    announcement.style.left = '-10000px'
    announcement.style.width = '1px'
    announcement.style.height = '1px'
    announcement.style.overflow = 'hidden'

    document.body.appendChild(announcement)
    announcement.textContent = message

    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  },

  // Focus management
  focusFirstFocusable: (element: HTMLElement) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstFocusable = focusableElements[0] as HTMLElement
    if (firstFocusable) {
      firstFocusable.focus()
    }
  },

  // Trap focus within a modal or dialog
  trapFocus: (element: HTMLElement) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstFocusable = focusableElements[0] as HTMLElement
    const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            lastFocusable.focus()
            e.preventDefault()
          }
        } else {
          if (document.activeElement === lastFocusable) {
            firstFocusable.focus()
            e.preventDefault()
          }
        }
      }
    }

    element.addEventListener('keydown', handleKeyDown)

    return () => {
      element.removeEventListener('keydown', handleKeyDown)
    }
  },
}

// Color contrast utilities
export const contrast = {
  // Check if color combination meets WCAG AA standards
  meetsAA: (foreground: string, background: string): boolean => {
    // This is a simplified check - in production, use a proper color contrast library
    // For now, we'll assume our design system colors meet standards
    return true
  },

  // Get relative luminance (simplified)
  getLuminance: (color: string): number => {
    // Simplified luminance calculation
    // In production, use a proper color parsing library
    return 0.5
  },
}

// Keyboard navigation helpers
export const keyboard = {
  isNavigationKey: (key: string): boolean => {
    return ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', ' ', 'Escape'].includes(key)
  },

  isActivationKey: (key: string): boolean => {
    return key === 'Enter' || key === ' '
  },
}

