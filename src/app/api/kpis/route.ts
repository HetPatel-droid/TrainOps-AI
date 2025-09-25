import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    await new Promise(resolve => setTimeout(resolve, 50))
    
    // Generate realistic KPI data
    const kpis = {
      throughput: {
        current: Math.floor(Math.random() * 5) + 22, // 22-26
        target: 28,
        unit: 'trains/hour'
      },
      avgDelay: {
        current: Math.floor(Math.random() * 8) + 8, // 8-15
        target: 8,
        unit: 'minutes'
      },
      onTimePercentage: {
        current: Math.floor(Math.random() * 15) + 75, // 75-89
        target: 85,
        unit: 'percentage'
      },
      sectionUtilization: {
        current: Math.floor(Math.random() * 20) + 60, // 60-79
        target: 75,
        unit: 'percentage'
      }
    }
    
    return NextResponse.json({
      success: true,
      data: kpis,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch KPIs' },
      { status: 500 }
    )
  }
}