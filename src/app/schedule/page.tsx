'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CalendarDays, Clock, Route, Users, AlertTriangle, ChevronRight } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { Train, ScheduleEvent } from '@/types'
import { ExportButton } from '@/components/ui/export-button'

interface GanttTask {
  id: string
  name: string
  startTime: string
  endTime: string
  duration: number
  progress: number
  status: 'on-time' | 'delayed' | 'completed' | 'cancelled'
  route: string
  platform?: string
  dependencies?: string[]
}

export default function SchedulePage() {
  const { user } = useAuthStore()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedView, setSelectedView] = useState('timeline')
  const [tasks, setTasks] = useState<GanttTask[]>([])
  const [scheduleEvents, setScheduleEvents] = useState<ScheduleEvent[]>([])
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  useEffect(() => {
    // Simulate fetching schedule data
    const mockTasks: GanttTask[] = [
      {
        id: 'T1001',
        name: 'Rajdhani Express',
        startTime: '06:00',
        endTime: '22:30',
        duration: 16.5,
        progress: 65,
        status: 'on-time',
        route: 'Delhi → Mumbai',
        platform: 'Platform 1'
      },
      {
        id: 'T1002',
        name: 'Shatabdi Express',
        startTime: '07:15',
        endTime: '15:45',
        duration: 8.5,
        progress: 80,
        status: 'delayed',
        route: 'Mumbai → Pune',
        platform: 'Platform 3'
      },
      {
        id: 'T1003',
        name: 'Duronto Express',
        startTime: '08:30',
        endTime: '20:15',
        duration: 11.75,
        progress: 45,
        status: 'on-time',
        route: 'Chennai → Bangalore',
        platform: 'Platform 2'
      },
      {
        id: 'T1004',
        name: 'Garib Rath',
        startTime: '09:45',
        endTime: '06:30',
        duration: 20.75,
        progress: 25,
        status: 'on-time',
        route: 'Kolkata → Delhi',
        platform: 'Platform 4'
      },
      {
        id: 'T1005',
        name: 'Humsafar Express',
        startTime: '11:00',
        endTime: '23:45',
        duration: 12.75,
        progress: 90,
        status: 'delayed',
        route: 'Ahmedabad → Mumbai',
        platform: 'Platform 5'
      }
    ]

    const mockEvents: ScheduleEvent[] = [
      {
        id: 'E1',
        type: 'departure',
        trainId: 'T1001',
        trainName: 'Rajdhani Express',
        time: '06:00',
        platform: 'Platform 1',
        status: 'on-time'
      },
      {
        id: 'E2',
        type: 'arrival',
        trainId: 'T1002',
        trainName: 'Shatabdi Express',
        time: '15:45',
        platform: 'Platform 3',
        status: 'delayed',
        delay: 15
      },
      {
        id: 'E3',
        type: 'maintenance',
        trainId: 'T1006',
        trainName: 'Track Maintenance',
        time: '02:00',
        platform: 'Track 2',
        status: 'scheduled',
        duration: 180
      }
    ]

    setTasks(mockTasks)
    setScheduleEvents(mockEvents)
  }, [selectedDate])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-time': return 'bg-green-500'
      case 'delayed': return 'bg-red-500'
      case 'completed': return 'bg-blue-500'
      case 'cancelled': return 'bg-gray-500'
      default: return 'bg-gray-400'
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'on-time': return 'default'
      case 'delayed': return 'destructive'
      case 'completed': return 'secondary'
      case 'cancelled': return 'outline'
      default: return 'secondary'
    }
  }

  const timeToPosition = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number)
    return ((hours + minutes / 60) / 24) * 100
  }

  const calculateDuration = (start: string, end: string): number => {
    const [startHours, startMinutes] = start.split(':').map(Number)
    const [endHours, endMinutes] = end.split(':').map(Number)
    
    let startTotal = startHours + startMinutes / 60
    let endTotal = endHours + endMinutes / 60
    
    // Handle overnight journeys
    if (endTotal < startTotal) {
      endTotal += 24
    }
    
    return endTotal - startTotal
  }

  const GanttChart = () => (
    <div className="space-y-4">
      {/* Time header */}
      <div className="relative h-8 border-b">
        <div className="flex text-xs text-muted-foreground">
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} className="flex-1 text-center border-r border-border">
              {i.toString().padStart(2, '0')}:00
            </div>
          ))}
        </div>
      </div>

      {/* Gantt bars */}
      <div className="space-y-3">
        {tasks.map((task) => {
          const startPos = timeToPosition(task.startTime)
          const duration = calculateDuration(task.startTime, task.endTime)
          const width = (duration / 24) * 100

          return (
            <div key={task.id} className="flex items-center space-x-4">
              <div className="w-48 flex-shrink-0">
                <div className="font-medium text-sm">{task.name}</div>
                <div className="text-xs text-muted-foreground">{task.route}</div>
              </div>
              
              <div className="flex-1 relative h-8">
                {/* Background track */}
                <div className="absolute inset-0 bg-muted rounded"></div>
                
                {/* Task bar */}
                <div
                  className={`absolute h-full rounded flex items-center px-2 ${getStatusColor(task.status)}`}
                  style={{
                    left: `${startPos}%`,
                    width: `${width}%`
                  }}
                >
                  {/* Progress bar */}
                  <div
                    className="absolute left-0 top-0 h-full bg-black/20 rounded"
                    style={{ width: `${task.progress}%` }}
                  ></div>
                  
                  <span className="relative text-white text-xs font-medium truncate">
                    {task.name}
                  </span>
                </div>
                
                {/* Time labels */}
                <div
                  className="absolute -bottom-5 text-xs text-muted-foreground"
                  style={{ left: `${startPos}%` }}
                >
                  {task.startTime}
                </div>
                <div
                  className="absolute -bottom-5 text-xs text-muted-foreground"
                  style={{ left: `${startPos + width}%` }}
                >
                  {task.endTime}
                </div>
              </div>
              
              <div className="w-20 flex-shrink-0">
                <Badge variant={getStatusBadgeVariant(task.status)}>
                  {task.status}
                </Badge>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  const ScheduleList = () => (
    <div className="space-y-4">
      {scheduleEvents.map((event) => (
        <Card key={event.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-3 h-3 rounded-full ${getStatusColor(event.status)}`}></div>
              <div>
                <div className="font-medium">{event.trainName}</div>
                <div className="text-sm text-muted-foreground capitalize">
                  {event.type} • {event.platform}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="font-medium">{event.time}</div>
              {event.delay && (
                <div className="text-sm text-red-600">+{event.delay}m delay</div>
              )}
              {event.duration && (
                <div className="text-sm text-muted-foreground">{event.duration}m</div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Schedule Management</h1>
            <p className="text-muted-foreground">
              View and manage train schedules and timelines
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-border rounded-md"
            />
            <ExportButton 
              data={{
                tasks,
                scheduleEvents,
                selectedDate,
                selectedView,
                timeRange: selectedTimeRange,
                generatedAt: new Date()
              }}
              filename="schedule-report"
              title="Schedule Report"
            />
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Trains</CardTitle>
              <Route className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tasks.length}</div>
              <p className="text-xs text-muted-foreground">
                Scheduled for today
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">On Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {tasks.filter(t => t.status === 'on-time').length}
              </div>
              <p className="text-xs text-muted-foreground">
                Running on schedule
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Delayed</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {tasks.filter(t => t.status === 'delayed').length}
              </div>
              <p className="text-xs text-muted-foreground">
                Behind schedule
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Capacity</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">
                Platform utilization
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Schedule View */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Train Schedule</CardTitle>
              <Tabs value={selectedView} onValueChange={setSelectedView}>
                <TabsList>
                  <TabsTrigger value="timeline">Timeline View</TabsTrigger>
                  <TabsTrigger value="list">List View</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedView} className="w-full">
              <TabsContent value="timeline" className="mt-6">
                <GanttChart />
              </TabsContent>
              <TabsContent value="list" className="mt-6">
                <ScheduleList />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Platform Status */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((platform) => {
                const platformTask = tasks.find(t => t.platform === `Platform ${platform}`)
                return (
                  <div key={platform} className="text-center">
                    <div className={`w-full h-20 rounded-lg border-2 ${
                      platformTask 
                        ? platformTask.status === 'on-time' 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-red-500 bg-red-50'
                        : 'border-gray-300 bg-gray-50'
                    } flex items-center justify-center`}>
                      <div>
                        <div className="font-bold">Platform {platform}</div>
                        {platformTask && (
                          <div className="text-xs text-muted-foreground">
                            {platformTask.name}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 text-sm">
                      {platformTask ? (
                        <Badge variant={getStatusBadgeVariant(platformTask.status)}>
                          {platformTask.status}
                        </Badge>
                      ) : (
                        <Badge variant="outline">Available</Badge>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}