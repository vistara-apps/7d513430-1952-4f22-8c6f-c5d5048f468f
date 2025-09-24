/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_APP_NAME: 'EcoTravel Reels',
    NEXT_PUBLIC_APP_TAGLINE: 'Craft stunning eco-conscious travel videos effortlessly',
  },
}

module.exports = nextConfig

