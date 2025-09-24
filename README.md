# EcoTravel Reels

Craft stunning eco-conscious travel videos effortlessly with AI-powered video creation for sustainable travelers.

## Features

- **Automated Video Generation**: Upload travel photos and itinerary data to create engaging video summaries
- **Curated Media Library**: Access royalty-free sustainable travel assets (videos, images, music)
- **Eco-Optimization Suggestions**: AI-powered recommendations for greener travel choices
- **Customizable Layouts**: Choose from highlight reels, day-by-day recaps, and more
- **Micro-transactions**: Pay-per-video model ($1-$5 based on length and features)
- **Farcaster Integration**: Share videos directly on the Farcaster social network
- **Base Blockchain**: Built on Ethereum L2 for fast, low-cost transactions

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Blockchain**: Base (Ethereum L2) via OnchainKit
- **File Storage**: Local file system (configurable for cloud storage)
- **UI Components**: Radix UI, Lucide Icons
- **State Management**: React Query (TanStack)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Base network wallet (for payments)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ecotravel-reels
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── onboarding/       # Onboarding flow components
├── lib/                  # Utility libraries
│   ├── prisma.ts         # Database client
│   └── utils.ts          # Helper functions
├── prisma/               # Database schema
└── public/               # Static assets
```

## Business Model

EcoTravel Reels uses a micro-transaction model:

- **Short videos** (≤30s): $1
- **Medium videos** (≤60s): $3
- **Long videos** (≤120s): $5
- **Premium features**: Additional costs for premium music/transitions

## API Documentation

### Projects
- `POST /api/projects` - Create a new project
- `GET /api/projects?userId=<id>` - Get user's projects

### Videos
- `POST /api/videos` - Create a video record
- `GET /api/videos?projectId=<id>` - Get project videos

### File Upload
- `POST /api/upload` - Upload media files

### Video Generation
- `POST /api/generate-video` - Start video generation process

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Environment Variables

See `.env.example` for required environment variables. Key variables include:

- `DATABASE_URL`: PostgreSQL connection string
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: For Base/Farcaster integration
- `OPENAI_API_KEY`: For AI-powered features (optional)

## Deployment

The application can be deployed to Vercel, Netlify, or any platform supporting Next.js:

```bash
npm run build
npm start
```

Make sure to configure environment variables in your deployment platform.

