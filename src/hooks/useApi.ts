'use client'

import { useEffect, useCallback } from 'react'
import { useAuthStore } from '@/store/auth-store'

export function useApi() {
  const { token } = useAuthStore()

  const apiCall = useCallback(async (endpoint: string, options: RequestInit = {}) => {
    const headers = new Headers(options.headers)
    
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    
    headers.set('Content-Type', 'application/json')

    try {
      const response = await fetch(`/api${endpoint}`, {
        ...options,
        headers
      })

      if (!response.ok) {
        // Try to get error message from response
        let errorMessage = `HTTP ${response.status}`
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch {
          // If response is not JSON, use status text
          errorMessage = response.statusText || errorMessage
        }
        throw new Error(errorMessage)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error)
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error - please check your connection')
      }
      
      throw error
    }
  }, [token])

  return { apiCall }
}

// Custom hook for real-time data simulation
export function useWebSocket() {
  const updateTrainPositions = useCallback(() => {
    // Simulate train position updates
    const event = new CustomEvent('trainPositionUpdate', {
      detail: {
        trainId: `T00${Math.floor(Math.random() * 5) + 1}`,
        position: {
          progress: Math.floor(Math.random() * 100),
          sectionId: `SEC00${Math.floor(Math.random() * 5) + 1}`
        },
        timestamp: new Date().toISOString()
      }
    })
    window.dispatchEvent(event)
  }, [])

  const emitAlert = useCallback((alert: any) => {
    const event = new CustomEvent('newAlert', {
      detail: alert
    })
    window.dispatchEvent(event)
  }, [])

  const emitRecommendation = useCallback((recommendation: any) => {
    const event = new CustomEvent('newRecommendation', {
      detail: recommendation
    })
    window.dispatchEvent(event)
  }, [])

  useEffect(() => {
    // Simulate real-time updates every 10 seconds
    const interval = setInterval(() => {
      updateTrainPositions()
      
      // Occasionally emit alerts or recommendations
      if (Math.random() < 0.1) { // 10% chance
        emitAlert({
          id: `ALR${Date.now()}`,
          type: 'SYSTEM',
          severity: 'INFO',
          title: 'System Update',
          message: 'Live data simulation active',
          affectedTrains: [],
          affectedSections: [],
          timestamp: new Date().toISOString(),
          acknowledged: false
        })
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [updateTrainPositions, emitAlert, emitRecommendation])

  return {
    updateTrainPositions,
    emitAlert,
    emitRecommendation
  }
}