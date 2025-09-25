'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth-store'
import { useTrainStore } from '@/store/train-store'
import { useApi } from '@/hooks/useApi'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { 
  Train, 
  MapPin, 
  Clock, 
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Zap,
  Users
} from 'lucide-react'
import { ExportButton } from '@/components/ui/export-button'

export default function LiveTrackingPage() {
  const { isAuthenticated, user } = useAuthStore()
  const { trains, loading, error, setTrains, setLoading, setError } = useTrainStore()
  const { apiCall } = useApi()
  const router = useRouter()
  
  const [selectedTrain, setSelectedTrain] = useState<any>(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  const loadTrains = useCallback(async () => {
    if (!isAuthenticated) return
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await apiCall('/trains')
      setTrains(response.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load trains')
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, apiCall, setTrains, setLoading, setError])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
    
    loadTrains()
  }, [isAuthenticated, router, loadTrains])

  // Auto-refresh every 5 seconds
  useEffect(() => {
    if (!autoRefresh) return
    
    const interval = setInterval(loadTrains, 5000)
    return () => clearInterval(interval)
  }, [autoRefresh, loadTrains])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Checking authentication...</p>
        </div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ON_TIME': return 'bg-green-500'
      case 'DELAYED': return 'bg-red-500'
      case 'CRITICAL': return 'bg-red-700'
      default: return 'bg-gray-500'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ON_TIME': return <CheckCircle className="w-4 h-4" />
      case 'DELAYED': return <XCircle className="w-4 h-4" />
      case 'CRITICAL': return <AlertTriangle className="w-4 h-4" />
      default: return <Activity className="w-4 h-4" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'ON_TIME': return 'default'
      case 'DELAYED': return 'destructive'
      case 'CRITICAL': return 'destructive'
      default: return 'outline'
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Live Train Tracking</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Real-time monitoring of train positions and status
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <ExportButton 
              data={{
                trains,
                selectedTrain,
                autoRefresh,
                generatedAt: new Date()
              }}
              filename="live-tracking-report"
              title="Live Tracking Report"
              variant="outline"
              size="sm"
            />
            <Button
              variant={autoRefresh ? "default" : "outline"}
              size="sm"
              onClick={() => setAutoRefresh(!autoRefresh)}
            >
              <Activity className="w-4 h-4 mr-2" />
              {autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={loadTrains}
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {error && (
          <Card className="border-red-200 bg-red-50 dark:bg-red-900/20">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2 text-red-700 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Railway Map */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>Railway Network</span>
            </CardTitle>
            <CardDescription>
              Interactive map showing train positions and track sections
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 min-h-[400px]">
              {/* Railway Track Visualization */}
              <div className="space-y-8">
                {/* Main Line */}
                <div className="relative">
                  <h3 className="text-lg font-semibold mb-4">Main Line (Mumbai - Delhi)</h3>
                  <div className="relative bg-gray-300 dark:bg-gray-600 h-2 rounded-full">
                    {/* Track sections */}
                    <div className="absolute top-0 left-0 w-1/5 h-full bg-blue-200 dark:bg-blue-700 rounded-l-full"></div>
                    <div className="absolute top-0 left-1/5 w-1/5 h-full bg-green-200 dark:bg-green-700"></div>
                    <div className="absolute top-0 left-2/5 w-1/5 h-full bg-yellow-200 dark:bg-yellow-700"></div>
                    <div className="absolute top-0 left-3/5 w-1/5 h-full bg-purple-200 dark:bg-purple-700"></div>
                    <div className="absolute top-0 left-4/5 w-1/5 h-full bg-red-200 dark:bg-red-700 rounded-r-full"></div>
                    
                    {/* Train positions */}
                    {trains.filter(train => train.route.includes('Mumbai') && train.route.includes('Delhi')).map((train, index) => (
                      <div
                        key={train.id}
                        className={`absolute top-[-8px] w-6 h-6 rounded-full cursor-pointer transform -translate-x-1/2 ${getStatusColor(train.status)} flex items-center justify-center`}
                        style={{ left: `${train.position?.progress || 0}%` }}
                        onClick={() => setSelectedTrain(train)}
                        title={`${train.number} - ${train.name}`}
                      >
                        <Train className="w-3 h-3 text-white" />
                      </div>
                    ))}
                  </div>
                  
                  {/* Station markers */}
                  <div className="flex justify-between mt-3 text-sm text-gray-600 dark:text-gray-400">
                    <span>Mumbai</span>
                    <span>Nashik</span>
                    <span>Nagpur</span>
                    <span>Bhopal</span>
                    <span>Delhi</span>
                  </div>
                </div>

                {/* Branch Line */}
                <div className="relative">
                  <h3 className="text-lg font-semibold mb-4">Branch Line (Chennai - Bangalore)</h3>
                  <div className="relative bg-gray-300 dark:bg-gray-600 h-2 rounded-full">
                    <div className="absolute top-0 left-0 w-1/3 h-full bg-green-200 dark:bg-green-700 rounded-l-full"></div>
                    <div className="absolute top-0 left-1/3 w-1/3 h-full bg-blue-200 dark:bg-blue-700"></div>
                    <div className="absolute top-0 left-2/3 w-1/3 h-full bg-orange-200 dark:bg-orange-700 rounded-r-full"></div>
                    
                    {/* Train positions */}
                    {trains.filter(train => train.route.includes('Chennai') && train.route.includes('Bangalore')).map((train, index) => (
                      <div
                        key={train.id}
                        className={`absolute top-[-8px] w-6 h-6 rounded-full cursor-pointer transform -translate-x-1/2 ${getStatusColor(train.status)} flex items-center justify-center`}
                        style={{ left: `${train.position?.progress || 0}%` }}
                        onClick={() => setSelectedTrain(train)}
                        title={`${train.number} - ${train.name}`}
                      >
                        <Train className="w-3 h-3 text-white" />
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between mt-3 text-sm text-gray-600 dark:text-gray-400">
                    <span>Chennai</span>
                    <span>Kanchipuram</span>
                    <span>Bangalore</span>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-6 p-4 bg-white dark:bg-gray-700 rounded-lg">
                <h4 className="text-sm font-medium mb-2">Status Legend</h4>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span>On Time</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>Delayed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span>Ahead of Schedule</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Train List */}
        <Card>
          <CardHeader>
            <CardTitle>Active Trains</CardTitle>
            <CardDescription>
              {trains.length} trains currently being tracked
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && trains.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2">Loading trains...</span>
              </div>
            ) : (
              <div className="space-y-4">
                {trains.map((train) => (
                  <div
                    key={train.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                    onClick={() => setSelectedTrain(train)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(train.status)}`}></div>
                      <div>
                        <h3 className="font-medium">{train.number} - {train.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{train.route.join(' → ')}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Badge variant={getStatusVariant(train.status)}>
                        {getStatusIcon(train.status)}
                        <span className="ml-1 capitalize">{train.status.replace('_', ' ').toLowerCase()}</span>
                      </Badge>
                      
                      <div className="text-right text-sm">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{train.estimatedArrival}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                          <Users className="w-4 h-4" />
                          <span>{train.passengers || 'Unknown'} passengers</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Train Detail Modal */}
        <Dialog open={!!selectedTrain} onOpenChange={() => setSelectedTrain(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Train className="w-5 h-5" />
                <span>{selectedTrain?.number} - {selectedTrain?.name}</span>
              </DialogTitle>
              <DialogDescription>
                Detailed information about this train
              </DialogDescription>
            </DialogHeader>
            
            {selectedTrain && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="font-medium text-gray-600 dark:text-gray-400">Status</label>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant={getStatusVariant(selectedTrain.status)}>
                        {getStatusIcon(selectedTrain.status)}
                        <span className="ml-1 capitalize">{selectedTrain.status.replace('_', ' ').toLowerCase()}</span>
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <label className="font-medium text-gray-600 dark:text-gray-400">Progress</label>
                    <p className="mt-1">{selectedTrain.position?.progress || 0}%</p>
                  </div>
                  
                  <div>
                    <label className="font-medium text-gray-600 dark:text-gray-400">Estimated Arrival</label>
                    <p className="mt-1">{selectedTrain.estimatedArrival}</p>
                  </div>
                  
                  <div>
                    <label className="font-medium text-gray-600 dark:text-gray-400">Passengers</label>
                    <p className="mt-1">{selectedTrain.passengers || 'Unknown'}</p>
                  </div>
                  
                  <div className="col-span-2">
                    <label className="font-medium text-gray-600 dark:text-gray-400">Route</label>
                    <p className="mt-1">{selectedTrain.route.join(' → ')}</p>
                  </div>
                  
                  <div className="col-span-2">
                    <label className="font-medium text-gray-600 dark:text-gray-400">Current Section</label>
                    <p className="mt-1">{selectedTrain.position?.sectionId || 'Unknown'}</p>
                  </div>
                </div>
                
                {selectedTrain.status === 'DELAYED' && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <h4 className="font-medium text-red-700 dark:text-red-400 mb-1">Delay Information</h4>
                    <p className="text-sm text-red-600 dark:text-red-400">
                      This train is running approximately {selectedTrain.delay} minutes behind schedule.
                    </p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}