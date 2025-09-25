import { create } from 'zustand'
import { User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (user: User) => void
  initializeAuth: () => void
}

// Initialize auth state from localStorage
const getInitialAuthState = () => {
  if (typeof window === 'undefined') {
    return { user: null, token: null, isAuthenticated: false }
  }
  
  try {
    const stored = localStorage.getItem('trainops-auth')
    if (stored) {
      const data = JSON.parse(stored)
      if (data.isAuthenticated && data.user && data.token) {
        return data
      }
    }
  } catch (error) {
    console.error('Error loading auth state:', error)
  }
  
  return { user: null, token: null, isAuthenticated: false }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  ...getInitialAuthState(),
  
  login: (user: User, token: string) => {
    set({
      user,
      token,
      isAuthenticated: true
    })
    // Store in localStorage manually
    if (typeof window !== 'undefined') {
      localStorage.setItem('trainops-auth', JSON.stringify({
        user,
        token,
        isAuthenticated: true
      }))
    }
  },
  
  logout: () => {
    set({
      user: null,
      token: null,
      isAuthenticated: false
    })
    // Clear localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('trainops-auth')
    }
  },
  
  updateUser: (user: User) => {
    set({ user })
    // Update localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('trainops-auth')
      if (stored) {
        const data = JSON.parse(stored)
        localStorage.setItem('trainops-auth', JSON.stringify({
          ...data,
          user
        }))
      }
    }
  },
  
  initializeAuth: () => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('trainops-auth')
        if (stored) {
          const data = JSON.parse(stored)
          if (data.isAuthenticated && data.user && data.token) {
            set({
              user: data.user,
              token: data.token,
              isAuthenticated: true
            })
          }
        }
      } catch (error) {
        console.error('Error initializing auth state:', error)
      }
    }
  }
}))