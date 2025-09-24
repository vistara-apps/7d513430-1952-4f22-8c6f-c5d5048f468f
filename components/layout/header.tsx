'use client'

import Link from 'next/link'
import { Leaf } from 'lucide-react'
import { cn } from '@/lib/design-system'

interface HeaderProps {
  className?: string
}

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn('bg-surface border-b border-border', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text-primary">
              EcoTravel Reels
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/create"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              Create
            </Link>
            <Link
              href="/library"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              Library
            </Link>
            <Link
              href="/about"
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              About
            </Link>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button className="text-text-secondary hover:text-text-primary transition-colors">
              Sign In
            </button>
            <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

