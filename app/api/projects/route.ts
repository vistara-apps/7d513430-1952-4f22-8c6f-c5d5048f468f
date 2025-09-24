import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createProjectSchema = z.object({
  userId: z.string(),
  photos: z.array(z.string()),
  itineraryData: z.any(),
  selectedLayout: z.string(),
  customizationOptions: z.any().optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createProjectSchema.parse(body)

    const project = await prisma.projectConfig.create({
      data: {
        userId: validatedData.userId,
        photos: validatedData.photos,
        itineraryData: validatedData.itineraryData,
        selectedLayout: validatedData.selectedLayout,
        customizationOptions: validatedData.customizationOptions || {}
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const projects = await prisma.projectConfig.findMany({
      where: { userId },
      include: {
        videos: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(projects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

