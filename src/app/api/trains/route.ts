import { NextRequest, NextResponse } from 'next/server'
import { mockTrains } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const url = new URL(request.url)
    const limit = url.searchParams.get('limit')
    const status = url.searchParams.get('status')
    
    let trains = [...mockTrains]
    
    // Filter by status if provided
    if (status) {
      trains = trains.filter(train => train.status === status)
    }
    
    // Limit results if specified
    if (limit) {
      trains = trains.slice(0, parseInt(limit))
    }
    
    return NextResponse.json({
      success: true,
      data: trains,
      count: trains.length,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trains' },
      { status: 500 }
    )
  }
}