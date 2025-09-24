'use client'

import { useState, useRef, DragEvent, ChangeEvent } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/design-system'
import { CTAButton } from './cta-button'

interface MediaUploaderProps {
  onFilesSelected: (files: File[]) => void
  accept?: string
  maxFiles?: number
  maxSize?: number // in MB
  variant?: 'image' | 'video'
  className?: string
}

export function MediaUploader({
  onFilesSelected,
  accept = 'image/*',
  maxFiles = 10,
  maxSize = 10,
  variant = 'image',
  className,
}: MediaUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    handleFiles(files)
  }

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter(file => {
      const isValidType = variant === 'image' ? file.type.startsWith('image/') : file.type.startsWith('video/') || file.type.startsWith('image/')
      const isValidSize = file.size <= maxSize * 1024 * 1024
      return isValidType && isValidSize
    })

    const newFiles = [...selectedFiles, ...validFiles].slice(0, maxFiles)
    setSelectedFiles(newFiles)
    onFilesSelected(newFiles)
  }

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
    onFilesSelected(newFiles)
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          isDragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50',
          selectedFiles.length > 0 && 'border-solid border-primary/20'
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <div className="flex flex-col items-center space-y-4">
          {variant === 'image' ? (
            <ImageIcon className="w-12 h-12 text-text-secondary" />
          ) : (
            <Upload className="w-12 h-12 text-text-secondary" />
          )}
          <div>
            <p className="text-lg font-medium text-text-primary">
              {selectedFiles.length > 0
                ? `${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''} selected`
                : `Drop your ${variant === 'image' ? 'photos' : 'media'} here`
              }
            </p>
            <p className="text-sm text-text-secondary mt-1">
              or click to browse ({maxFiles} max, {maxSize}MB each)
            </p>
          </div>
          <CTAButton variant="secondary" size="sm">
            Choose Files
          </CTAButton>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={handleFileInput}
        />
      </div>

      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-text-primary">Selected Files:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-surface rounded-md p-3 border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                    {variant === 'image' ? (
                      <ImageIcon className="w-4 h-4 text-primary" />
                    ) : (
                      <Upload className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary truncate max-w-32">
                      {file.name}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {(file.size / 1024 / 1024).toFixed(1)}MB
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFile(index)
                  }}
                  className="text-text-secondary hover:text-destructive transition-colors"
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

