'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTAButton } from './cta-button'

interface MediaUploaderProps {
  onFilesSelected: (files: File[]) => void
  accept?: Record<string, string[]>
  maxFiles?: number
  maxSize?: number
  variant?: 'image' | 'video'
  className?: string
}

export function MediaUploader({
  onFilesSelected,
  accept = {
    'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
  },
  maxFiles = 10,
  maxSize = 10 * 1024 * 1024, // 10MB
  variant = 'image',
  className
}: MediaUploaderProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = [...selectedFiles, ...acceptedFiles].slice(0, maxFiles)
    setSelectedFiles(newFiles)
    onFilesSelected(newFiles)
  }, [selectedFiles, maxFiles, onFilesSelected])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxFiles: maxFiles - selectedFiles.length,
    maxSize,
    disabled: selectedFiles.length >= maxFiles
  })

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
    onFilesSelected(newFiles)
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          isDragActive
            ? 'border-eco-primary bg-eco-primary/5'
            : 'border-eco-text-secondary/30 hover:border-eco-primary/50',
          selectedFiles.length >= maxFiles && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center space-y-4">
          {variant === 'image' ? (
            <ImageIcon className="h-12 w-12 text-eco-text-secondary" />
          ) : (
            <Upload className="h-12 w-12 text-eco-text-secondary" />
          )}
          <div>
            <p className="text-lg font-medium text-eco-text-primary">
              {isDragActive ? 'Drop your files here' : `Upload ${variant}s`}
            </p>
            <p className="text-sm text-eco-text-secondary mt-1">
              Drag & drop or click to select files
            </p>
            <p className="text-xs text-eco-text-secondary mt-2">
              Max {maxFiles} files, up to {(maxSize / (1024 * 1024)).toFixed(0)}MB each
            </p>
          </div>
        </div>
      </div>

      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-eco-text-primary">
            Selected files ({selectedFiles.length}/{maxFiles})
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-eco-surface rounded-md border"
              >
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  {variant === 'image' ? (
                    <ImageIcon className="h-8 w-8 text-eco-text-secondary flex-shrink-0" />
                  ) : (
                    <div className="h-8 w-8 bg-eco-primary/10 rounded flex items-center justify-center flex-shrink-0">
                      <div className="h-2 w-2 bg-eco-primary rounded-full" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-eco-text-primary truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-eco-text-secondary">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <CTAButton
                  variant="icon"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="flex-shrink-0"
                >
                  <X className="h-4 w-4" />
                </CTAButton>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

