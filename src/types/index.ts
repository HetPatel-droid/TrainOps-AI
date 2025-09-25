export interface Train {
  id: string
  number: string
  name: string
  type: 'EXPRESS' | 'PASSENGER' | 'FREIGHT' | 'MAIL'
  priority: 'HIGH' | 'MEDIUM' | 'LOW'
  status: 'ON_TIME' | 'DELAYED' | 'CRITICAL'
  currentStation: string
  nextStation: string
  scheduledArrival: string
  estimatedArrival: string
  delay: number // in minutes
  platform?: string
  position: {
    lat: number
    lng: number
    sectionId: string
    progress: number // 0-100%
  }
  passengers?: number
  route: string[]
}

export interface TrainSection {
  id: string
  name: string
  startStation: string
  endStation: string
  distance: number // in km
  maxSpeed: number
  currentTrains: string[]
  status: 'CLEAR' | 'OCCUPIED' | 'BLOCKED'
  signals: Signal[]
}

export interface Signal {
  id: string
  position: number // 0-100% along section
  status: 'GREEN' | 'YELLOW' | 'RED'
  type: 'AUTOMATIC' | 'MANUAL'
}

export interface ScheduleEvent {
  id: string
  type: 'departure' | 'arrival' | 'maintenance'
  trainId: string
  trainName: string
  time: string
  platform: string
  status: 'on-time' | 'delayed' | 'scheduled' | 'cancelled'
  delay?: number // in minutes
  duration?: number // in minutes for maintenance
}

export interface AIRecommendation {
  id: string
  type: 'PRECEDENCE' | 'HOLDING' | 'PLATFORM' | 'ROUTE'
  trainId: string
  title: string
  description: string
  impact: string
  confidence: number // 0-100%
  urgency: 'LOW' | 'MEDIUM' | 'HIGH'
  createdAt: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED'
  controllerAction?: {
    action: 'APPROVE' | 'OVERRIDE' | 'DELAY'
    timestamp: string
    reason?: string
    userId: string
  }
}

export interface User {
  id: string
  name: string
  email: string
  role: 'CONTROLLER' | 'ADMIN' | 'OBSERVER'
  station?: string
  permissions: Permission[]
  lastActive: string
}

export interface Permission {
  resource: string
  actions: ('READ' | 'WRITE' | 'APPROVE' | 'OVERRIDE')[]
}

export interface Alert {
  id: string
  type: 'DELAY' | 'ACCIDENT' | 'WEATHER' | 'SYSTEM' | 'SECURITY'
  severity: 'INFO' | 'WARNING' | 'CRITICAL'
  title: string
  message: string
  affectedTrains: string[]
  affectedSections: string[]
  timestamp: string
  acknowledged: boolean
  acknowledgedBy?: string
}

export interface KPI {
  throughput: {
    current: number
    target: number
    unit: 'trains/hour'
  }
  avgDelay: {
    current: number
    target: number
    unit: 'minutes'
  }
  onTimePercentage: {
    current: number
    target: number
    unit: 'percentage'
  }
  sectionUtilization: {
    current: number
    target: number
    unit: 'percentage'
  }
}

export interface Schedule {
  id: string
  trainId: string
  stationId: string
  scheduledTime: string
  estimatedTime: string
  actualTime?: string
  platform?: string
  type: 'ARRIVAL' | 'DEPARTURE'
  status: 'SCHEDULED' | 'DELAYED' | 'COMPLETED' | 'CANCELLED'
}

export interface Station {
  id: string
  name: string
  code: string
  platforms: Platform[]
  coordinates: {
    lat: number
    lng: number
  }
  facilities: string[]
}

export interface Platform {
  id: string
  number: string
  length: number // in meters
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE'
  currentTrain?: string
  nextTrain?: {
    id: string
    eta: string
  }
}

export interface SystemStatus {
  id: string
  name: string
  type: 'SIGNALING' | 'TMS' | 'TIMETABLE' | 'ROLLING_STOCK' | 'WEATHER'
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR'
  lastUpdate: string
  health: number // 0-100%
  url?: string
}

export interface SimulationScenario {
  id: string
  name: string
  description: string
  changes: {
    type: 'DELAY_TRAIN' | 'BLOCK_SECTION' | 'PLATFORM_UNAVAILABLE' | 'WEATHER_DELAY'
    trainId?: string
    sectionId?: string
    platformId?: string
    delayMinutes?: number
    duration?: number // in minutes
  }[]
  results?: {
    affectedTrains: string[]
    totalDelayMinutes: number
    throughputImpact: number
    originalSchedule: Schedule[]
    optimizedSchedule: Schedule[]
  }
}