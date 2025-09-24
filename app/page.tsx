import Link from 'next/link'
import { CTAButton } from '@/components/ui/cta-button'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-6xl font-bold text-text-primary mb-6">
          EcoTravel Reels
        </h1>
        <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          Craft stunning eco-conscious travel videos effortlessly. Turn your travel photos and itinerary data into captivating video summaries with sustainable travel themes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/create">
            <CTAButton variant="primary" size="lg">
              Start Creating
            </CTAButton>
          </Link>
          <CTAButton variant="secondary" size="lg">
            Learn More
          </CTAButton>
        </div>
      </div>
    </div>
  )
}
