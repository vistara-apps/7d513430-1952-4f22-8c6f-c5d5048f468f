// Error handling utilities for EcoTravel Reels

export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UPLOAD_ERROR: 'UPLOAD_ERROR',
  VIDEO_GENERATION_ERROR: 'VIDEO_GENERATION_ERROR',
  PAYMENT_ERROR: 'PAYMENT_ERROR',
  AUTH_ERROR: 'AUTH_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
} as const

export function handleApiError(error: any): { message: string; code: string } {
  if (error instanceof AppError) {
    return {
      message: error.message,
      code: error.code,
    }
  }

  if (error?.response) {
    // API error response
    return {
      message: error.response.data?.message || 'An API error occurred',
      code: error.response.data?.code || ErrorCodes.NETWORK_ERROR,
    }
  }

  if (error?.message) {
    return {
      message: error.message,
      code: ErrorCodes.NETWORK_ERROR,
    }
  }

  return {
    message: 'An unexpected error occurred',
    code: ErrorCodes.NETWORK_ERROR,
  }
}

export function logError(error: any, context?: string) {
  const errorInfo = {
    message: error?.message || 'Unknown error',
    stack: error?.stack,
    context,
    timestamp: new Date().toISOString(),
  }

  console.error('Application Error:', errorInfo)

  // In a real app, you might send this to an error reporting service
  // like Sentry, LogRocket, etc.
}

