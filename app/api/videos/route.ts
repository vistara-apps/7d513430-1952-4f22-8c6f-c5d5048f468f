import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createVideoSchema = z.object({
  projectId: z.string(),
  userId: z.string(),
  videoUrl: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  status: z.string().default('processing')
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createVideoSchema.parse(body)

    const video = await prisma.generatedVideo.create({
      data: {
        projectId: validatedData.projectId,
        userId: validatedData.userId,
        videoUrl: validatedData.videoUrl,
        thumbnailUrl: validatedData.thumbnailUrl,
        status: validatedData.status
      }
    })

    return NextResponse.json(video)
  } catch (error) {
    console.error('Error creating video:', error)
    return NextResponse.json(
      { error: 'Failed to create video' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')
    const userId = searchParams.get('userId')

    let where: any = {}
    if (projectId) where.projectId = projectId
    if (userId) where.userId = userId

    const videos = await prisma.generatedVideo.findMany({
      where,
      include: {
        project: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(videos)
  } catch (error) {
    console.error('Error fetching videos:', error)
    return NextResponse.json(
      { error: 'Failed to fetch videos' },
      { status: 500 }
    )
  }
}

