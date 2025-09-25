import { Train, TrainSection, AIRecommendation, Alert, Schedule, Station, SystemStatus } from '@/types'

export const mockTrains: Train[] = [
  {
    id: 'T001',
    number: '12951',
    name: 'Rajdhani Express',
    type: 'EXPRESS',
    priority: 'HIGH',
    status: 'DELAYED',
    currentStation: 'New Delhi',
    nextStation: 'Ghaziabad',
    scheduledArrival: '2025-09-23T14:30:00Z',
    estimatedArrival: '2025-09-23T14:55:00Z',
    delay: 25,
    platform: 'Platform 1',
    position: {
      lat: 28.6448,
      lng: 77.2167,
      sectionId: 'SEC001',
      progress: 15
    },
    passengers: 1200,
    route: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Kanpur', 'Lucknow']
  },
  {
    id: 'T002',
    number: '12002',
    name: 'Shatabdi Express',
    type: 'EXPRESS',
    priority: 'HIGH',
    status: 'ON_TIME',
    currentStation: 'Ghaziabad',
    nextStation: 'Aligarh',
    scheduledArrival: '2025-09-23T15:15:00Z',
    estimatedArrival: '2025-09-23T15:15:00Z',
    delay: 0,
    platform: 'Platform 2',
    position: {
      lat: 28.6692,
      lng: 77.4538,
      sectionId: 'SEC002',
      progress: 45
    },
    passengers: 800,
    route: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Agra']
  },
  {
    id: 'T003',
    number: '16317',
    name: 'Himsagar Express',
    type: 'EXPRESS',
    priority: 'MEDIUM',
    status: 'CRITICAL',
    currentStation: 'Kanpur',
    nextStation: 'Lucknow',
    scheduledArrival: '2025-09-23T16:00:00Z',
    estimatedArrival: '2025-09-23T16:45:00Z',
    delay: 45,
    platform: 'Platform 3',
    position: {
      lat: 26.4499,
      lng: 80.3319,
      sectionId: 'SEC003',
      progress: 78
    },
    passengers: 1500,
    route: ['Kanyakumari', 'Chennai', 'Vijayawada', 'Bhopal', 'Delhi', 'Jammu']
  },
  {
    id: 'T004',
    number: '12423',
    name: 'Dibrugarh Rajdhani',
    type: 'EXPRESS',
    priority: 'HIGH',
    status: 'ON_TIME',
    currentStation: 'Lucknow',
    nextStation: 'Bareilly',
    scheduledArrival: '2025-09-23T17:30:00Z',
    estimatedArrival: '2025-09-23T17:30:00Z',
    delay: 0,
    position: {
      lat: 26.8467,
      lng: 80.9462,
      sectionId: 'SEC004',
      progress: 32
    },
    passengers: 900,
    route: ['New Delhi', 'Lucknow', 'Bareilly', 'Moradabad', 'Dibrugarh']
  },
  {
    id: 'T005',
    number: '15009',
    name: 'Darbhanga Express',
    type: 'PASSENGER',
    priority: 'LOW',
    status: 'DELAYED',
    currentStation: 'Gonda',
    nextStation: 'Faizabad',
    scheduledArrival: '2025-09-23T18:00:00Z',
    estimatedArrival: '2025-09-23T18:15:00Z',
    delay: 15,
    position: {
      lat: 27.1333,
      lng: 81.9667,
      sectionId: 'SEC005',
      progress: 60
    },
    passengers: 600,
    route: ['Mumbai', 'Lucknow', 'Gonda', 'Darbhanga']
  }
]

export const mockSections: TrainSection[] = [
  {
    id: 'SEC001',
    name: 'New Delhi - Ghaziabad',
    startStation: 'New Delhi',
    endStation: 'Ghaziabad',
    distance: 45,
    maxSpeed: 110,
    currentTrains: ['T001'],
    status: 'OCCUPIED',
    signals: [
      { id: 'SIG001', position: 25, status: 'YELLOW', type: 'AUTOMATIC' },
      { id: 'SIG002', position: 75, status: 'GREEN', type: 'MANUAL' }
    ]
  },
  {
    id: 'SEC002',
    name: 'Ghaziabad - Aligarh',
    startStation: 'Ghaziabad',
    endStation: 'Aligarh',
    distance: 134,
    maxSpeed: 130,
    currentTrains: ['T002'],
    status: 'OCCUPIED',
    signals: [
      { id: 'SIG003', position: 30, status: 'GREEN', type: 'AUTOMATIC' },
      { id: 'SIG004', position: 80, status: 'GREEN', type: 'AUTOMATIC' }
    ]
  },
  {
    id: 'SEC003',
    name: 'Kanpur - Lucknow',
    startStation: 'Kanpur',
    endStation: 'Lucknow',
    distance: 77,
    maxSpeed: 110,
    currentTrains: ['T003'],
    status: 'OCCUPIED',
    signals: [
      { id: 'SIG005', position: 40, status: 'RED', type: 'MANUAL' },
      { id: 'SIG006', position: 90, status: 'YELLOW', type: 'AUTOMATIC' }
    ]
  }
]

export const mockRecommendations: AIRecommendation[] = [
  {
    id: 'REC001',
    type: 'PRECEDENCE',
    trainId: 'T001',
    title: 'Prioritize Rajdhani Express',
    description: 'Give precedence to 12951 Rajdhani Express over 15009 Darbhanga Express at Ghaziabad junction',
    impact: 'Reduces overall network delay by 12 minutes',
    confidence: 87,
    urgency: 'HIGH',
    createdAt: '2025-09-23T14:45:00Z',
    status: 'PENDING'
  },
  {
    id: 'REC002',
    type: 'HOLDING',
    trainId: 'T003',
    title: 'Hold Himsagar Express',
    description: 'Hold 16317 Himsagar Express at Kanpur for 15 minutes to allow faster trains to overtake',
    impact: 'Improves punctuality of 3 downstream trains',
    confidence: 92,
    urgency: 'MEDIUM',
    createdAt: '2025-09-23T15:20:00Z',
    status: 'PENDING'
  },
  {
    id: 'REC003',
    type: 'PLATFORM',
    trainId: 'T002',
    title: 'Platform Change Recommendation',
    description: 'Move 12002 Shatabdi Express to Platform 4 for faster departure',
    impact: 'Saves 8 minutes turnaround time',
    confidence: 75,
    urgency: 'LOW',
    createdAt: '2025-09-23T15:30:00Z',
    status: 'APPROVED',
    controllerAction: {
      action: 'APPROVE',
      timestamp: '2025-09-23T15:32:00Z',
      userId: '1',
      reason: 'Platform 4 available and closer to yard'
    }
  }
]

export const mockAlerts: Alert[] = [
  {
    id: 'ALR001',
    type: 'DELAY',
    severity: 'WARNING',
    title: 'Train 12951 Running Late',
    message: 'Rajdhani Express delayed by 25 minutes due to signal clearance at outer signal',
    affectedTrains: ['T001'],
    affectedSections: ['SEC001'],
    timestamp: '2025-09-23T14:25:00Z',
    acknowledged: false
  },
  {
    id: 'ALR002',
    type: 'SYSTEM',
    severity: 'INFO',
    title: 'AI Optimization Complete',
    message: 'Schedule optimized for next 4 hours. 3 trains re-prioritized for better network flow.',
    affectedTrains: ['T001', 'T002', 'T003'],
    affectedSections: ['SEC001', 'SEC002', 'SEC003'],
    timestamp: '2025-09-23T15:10:00Z',
    acknowledged: true,
    acknowledgedBy: '1'
  },
  {
    id: 'ALR003',
    type: 'WEATHER',
    severity: 'CRITICAL',
    title: 'Fog Alert - Delhi Region',
    message: 'Dense fog reported in Delhi-NCR region. Visibility reduced to 50 meters. Speed restrictions in effect.',
    affectedTrains: ['T001', 'T002'],
    affectedSections: ['SEC001', 'SEC002'],
    timestamp: '2025-09-23T13:45:00Z',
    acknowledged: true,
    acknowledgedBy: '2'
  }
]

export const mockStations: Station[] = [
  {
    id: 'STN001',
    name: 'New Delhi',
    code: 'NDLS',
    coordinates: { lat: 28.6448, lng: 77.2167 },
    platforms: [
      { id: 'P1', number: '1', length: 650, status: 'OCCUPIED', currentTrain: 'T001' },
      { id: 'P2', number: '2', length: 650, status: 'AVAILABLE' },
      { id: 'P3', number: '3', length: 450, status: 'MAINTENANCE' },
      { id: 'P4', number: '4', length: 650, status: 'AVAILABLE' }
    ],
    facilities: ['Waiting Room', 'Restaurant', 'ATM', 'Parking', 'WiFi']
  },
  {
    id: 'STN002',
    name: 'Ghaziabad',
    code: 'GZB',
    coordinates: { lat: 28.6692, lng: 77.4538 },
    platforms: [
      { id: 'P5', number: '1', length: 400, status: 'AVAILABLE' },
      { id: 'P6', number: '2', length: 400, status: 'OCCUPIED', currentTrain: 'T002' }
    ],
    facilities: ['Waiting Room', 'Food Stall', 'Parking']
  }
]

export const mockSystemStatus: SystemStatus[] = [
  {
    id: 'SYS001',
    name: 'Signaling System',
    type: 'SIGNALING',
    status: 'CONNECTED',
    lastUpdate: '2025-09-23T15:45:00Z',
    health: 98
  },
  {
    id: 'SYS002',
    name: 'Train Management System',
    type: 'TMS',
    status: 'CONNECTED',
    lastUpdate: '2025-09-23T15:44:30Z',
    health: 95
  },
  {
    id: 'SYS003',
    name: 'Timetable System',
    type: 'TIMETABLE',
    status: 'CONNECTED',
    lastUpdate: '2025-09-23T15:45:15Z',
    health: 92
  },
  {
    id: 'SYS004',
    name: 'Rolling Stock Management',
    type: 'ROLLING_STOCK',
    status: 'ERROR',
    lastUpdate: '2025-09-23T15:30:00Z',
    health: 45
  },
  {
    id: 'SYS005',
    name: 'Weather Data Feed',
    type: 'WEATHER',
    status: 'CONNECTED',
    lastUpdate: '2025-09-23T15:45:30Z',
    health: 88
  }
]