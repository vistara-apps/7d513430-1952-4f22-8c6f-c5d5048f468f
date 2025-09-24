// Design system tokens and utilities for EcoTravel Reels

export const colors = {
  primary: 'hsl(175, 70%, 40%)',
  accent: 'hsl(30, 90%, 50%)',
  bg: 'hsl(200, 30%, 95%)',
  surface: 'hsl(0, 0%, 100%)',
  'text-primary': 'hsl(200, 50%, 15%)',
  'text-secondary': 'hsl(200, 30%, 40%)',
}

export const typography = {
  display: 'text-4xl font-bold',
  headline: 'text-2xl font-semibold',
  body: 'text-base leading-7',
  caption: 'text-sm text-textSecondary',
}

export const spacing = {
  sm: '8px',
  md: '12px',
  lg: '20px',
}

export const radius = {
  sm: '6px',
  md: '10px',
  lg: '16px',
}

export const shadows = {
  card: '0 8px 24px hsla(0, 0%, 0%, 0.12)',
}

export const motion = {
  duration: {
    fast: 150,
    base: 250,
    slow: 400,
  },
  easing: 'cubic-bezier(0.22,1,0.36,1)',
}

// Utility function to combine class names
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

