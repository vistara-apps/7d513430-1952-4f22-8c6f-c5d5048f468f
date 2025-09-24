import { NextRequest, NextResponse } from 'next/server'
import { GeneratedVideoModel } from '@/lib/models/generated-video'
import { VideoGenerationRequest, ApiResponse } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: VideoGenerationRequest = await request.json()

    // Validate request
    if (!body.photos || body.photos.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'At least one photo is required'
      } as ApiResponse<null>, { status: 400 })
    }

    if (!body.layout) {
      return NextResponse.json({
        success: false,
        error: 'Video layout is required'
      } as ApiResponse<null>, { status: 400 })
    }

    // Create video record
    const videoId = `video-${Date.now()}`
    const video = await GeneratedVideoModel.create({
      videoId,
      projectId: `project-${Date.now()}`, // In real app, this would come from project creation
      userId: 'demo-user', // In real app, this would come from auth
      videoUrl: `/videos/${videoId}.mp4`,
      thumbnailUrl: `/thumbnails/${videoId}.jpg`,
      status: 'processing',
    })

    // Simulate video processing (in real app, this would trigger background job)
    setTimeout(async () => {
      await GeneratedVideoModel.updateStatus(videoId, 'completed')
    }, 10000) // 10 seconds for demo

    return NextResponse.json({
      success: true,
      data: {
        videoId: video.videoId,
        status: video.status,
        estimatedDuration: 30, // seconds
      }
    } as ApiResponse<{ videoId: string; status: string; estimatedDuration: number }>)

  } catch (error) {
    console.error('Video generation error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to generate video'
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

    const videos = await GeneratedVideoModel.findByUserId(userId)

    return NextResponse.json({
      success: true,
      data: videos
    } as ApiResponse<any[]>)

  } catch (error) {
    console.error('Get videos error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch videos'
    } as ApiResponse<null>, { status: 500 })
  }
}

