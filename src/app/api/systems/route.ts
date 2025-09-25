import { NextRequest, NextResponse } from 'next/server'
import { mockSystemStatus } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Add some randomness to health values for realism
    const systems = mockSystemStatus.map(system => ({
      ...system,
      health: system.status === 'CONNECTED' 
        ? Math.max(85, system.health + (Math.random() - 0.5) * 10)
        : Math.max(20, system.health + (Math.random() - 0.5) * 20),
      lastUpdate: new Date().toISOString()
    }))
    
    return NextResponse.json({
      success: true,
      data: systems,
      count: systems.length,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch system status' },
      { status: 500 }
    )
  }
}