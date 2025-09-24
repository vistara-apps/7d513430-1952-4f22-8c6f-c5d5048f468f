import { NextRequest, NextResponse } from 'next/server'
import { ProjectConfigModel } from '@/lib/models/project-config'
import { ApiResponse, ProjectConfig } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: Omit<ProjectConfig, 'projectId' | 'createdAt'> = await request.json()

    // Validate required fields
    if (!body.userId) {
      return NextResponse.json({
        success: false,
        error: 'User ID is required'
      } as ApiResponse<null>, { status: 400 })
    }

    if (!body.photos || body.photos.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'At least one photo is required'
      } as ApiResponse<null>, { status: 400 })
    }

    // Create project config
    const project = await ProjectConfigModel.create({
      ...body,
      projectId: `project-${Date.now()}`,
    })

    return NextResponse.json({
      success: true,
      data: project
    } as ApiResponse<ProjectConfig>)

  } catch (error) {
    console.error('Project creation error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to create project'
    } as ApiResponse<null>, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({
        success: false,
        error: 'User ID is required'
      } as ApiResponse<null>, { status: 400 })
    }

    const projects = await ProjectConfigModel.findByUserId(userId)

    return NextResponse.json({
      success: true,
      data: projects
    } as ApiResponse<ProjectConfig[]>)

  } catch (error) {
    console.error('Get projects error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch projects'
    } as ApiResponse<null>, { status: 500 })
  }
}

