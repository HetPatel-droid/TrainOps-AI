'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle, AlertCircle, XCircle, RefreshCw, Settings, Wifi, WifiOff, Activity } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { ExportButton } from '@/components/ui/export-button'

interface SystemStatus {
  id: string
  name: string
  category: 'core' | 'monitoring' | 'communication' | 'safety'
  status: 'online' | 'offline' | 'warning' | 'maintenance'
  lastUpdate: string
  uptime: number
  latency?: number
  version?: string
  issues?: string[]
}

interface IntegrationEndpoint {
  id: string
  name: string
  type: 'api' | 'database' | 'queue' | 'webhook'
  url?: string
  status: 'connected' | 'disconnected' | 'error' | 'degraded'
  responseTime: number
  lastCheck: string
  errorCount: number
  successRate: number
}

interface DataFlow {
  id: string
  source: string
  destination: string
  dataType: string
  volume: number
  status: 'active' | 'inactive' | 'error'
  lastTransfer: string
}

export default function IntegrationPage() {
  const { user } = useAuthStore()
  const [systems, setSystems] = useState<SystemStatus[]>([])
  const [endpoints, setEndpoints] = useState<IntegrationEndpoint[]>([])
  const [dataFlows, setDataFlows] = useState<DataFlow[]>([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    fetchSystemData()
  }, [])

  const fetchSystemData = async () => {
    // Simulate fetching system integration data
    const mockSystems: SystemStatus[] = [
      {
        id: 'train-control',
        name: 'Train Control System',
        category: 'core',
        status: 'online',
        lastUpdate: new Date(Date.now() - 30000).toISOString(),
        uptime: 99.8,
        version: 'v2.1.3',
        latency: 12
      },
      {
        id: 'signal-management',
        name: 'Signal Management',
        category: 'safety',
        status: 'online',
        lastUpdate: new Date(Date.now() - 15000).toISOString(),
        uptime: 99.9,
        version: 'v1.8.2',
        latency: 8
      },
      {
        id: 'passenger-info',
        name: 'Passenger Information',
        category: 'communication',
        status: 'warning',
        lastUpdate: new Date(Date.now() - 45000).toISOString(),
        uptime: 97.5,
        version: 'v3.0.1',
        latency: 156,
        issues: ['High latency detected', 'Database connection unstable']
      },
      {
        id: 'track-monitoring',
        name: 'Track Monitoring',
        category: 'monitoring',
        status: 'online',
        lastUpdate: new Date(Date.now() - 10000).toISOString(),
        uptime: 98.7,
        version: 'v1.5.4',
        latency: 25
      },
      {
        id: 'weather-system',
        name: 'Weather Integration',
        category: 'monitoring',
        status: 'maintenance',
        lastUpdate: new Date(Date.now() - 120000).toISOString(),
        uptime: 95.2,
        version: 'v2.3.0',
        issues: ['Scheduled maintenance in progress']
      },
      {
        id: 'ticketing-system',
        name: 'Ticketing System',
        category: 'core',
        status: 'offline',
        lastUpdate: new Date(Date.now() - 300000).toISOString(),
        uptime: 89.3,
        version: 'v4.2.1',
        issues: ['Connection timeout', 'Service unreachable']
      }
    ]

    const mockEndpoints: IntegrationEndpoint[] = [
      {
        id: 'train-api',
        name: 'Train Position API',
        type: 'api',
        url: 'https://api.railway.gov.in/trains',
        status: 'connected',
        responseTime: 245,
        lastCheck: new Date(Date.now() - 60000).toISOString(),
        errorCount: 2,
        successRate: 99.2
      },
      {
        id: 'schedule-db',
        name: 'Schedule Database',
        type: 'database',
        status: 'connected',
        responseTime: 89,
        lastCheck: new Date(Date.now() - 30000).toISOString(),
        errorCount: 0,
        successRate: 100
      },
      {
        id: 'alert-queue',
        name: 'Alert Message Queue',
        type: 'queue',
        status: 'degraded',
        responseTime: 1250,
        lastCheck: new Date(Date.now() - 45000).toISOString(),
        errorCount: 15,
        successRate: 94.8
      },
      {
        id: 'notification-webhook',
        name: 'Notification Webhook',
        type: 'webhook',
        url: 'https://notifications.railway.com/webhook',
        status: 'error',
        responseTime: 0,
        lastCheck: new Date(Date.now() - 180000).toISOString(),
        errorCount: 23,
        successRate: 76.3
      }
    ]

    const mockDataFlows: DataFlow[] = [
      {
        id: 'flow-1',
        source: 'GPS Sensors',
        destination: 'Train Control System',
        dataType: 'Location Data',
        volume: 1250,
        status: 'active',
        lastTransfer: new Date(Date.now() - 5000).toISOString()
      },
      {
        id: 'flow-2',
        source: 'Signal Controllers',
        destination: 'Safety Management',
        dataType: 'Signal Status',
        volume: 850,
        status: 'active',
        lastTransfer: new Date(Date.now() - 8000).toISOString()
      },
      {
        id: 'flow-3',
        source: 'Ticketing System',
        destination: 'Passenger Info',
        dataType: 'Booking Data',
        volume: 0,
        status: 'error',
        lastTransfer: new Date(Date.now() - 300000).toISOString()
      }
    ]

    setSystems(mockSystems)
    setEndpoints(mockEndpoints)
    setDataFlows(mockDataFlows)
  }

  const refreshSystems = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    await fetchSystemData()
    setIsRefreshing(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
      case 'connected':
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'warning':
      case 'degraded':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'offline':
      case 'disconnected':
      case 'error':
      case 'inactive':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'maintenance':
        return <Settings className="h-4 w-4 text-blue-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'online':
      case 'connected':
      case 'active':
        return 'default'
      case 'warning':
      case 'degraded':
        return 'secondary'
      case 'offline':
      case 'disconnected':
      case 'error':
      case 'inactive':
        return 'destructive'
      case 'maintenance':
        return 'outline'
      default:
        return 'secondary'
    }
  }

  const filteredSystems = selectedCategory === 'all' 
    ? systems 
    : systems.filter(system => system.category === selectedCategory)

  const systemStats = {
    total: systems.length,
    online: systems.filter(s => s.status === 'online').length,
    warning: systems.filter(s => s.status === 'warning').length,
    offline: systems.filter(s => s.status === 'offline' || s.status === 'maintenance').length
  }

  const endpointStats = {
    total: endpoints.length,
    connected: endpoints.filter(e => e.status === 'connected').length,
    degraded: endpoints.filter(e => e.status === 'degraded').length,
    error: endpoints.filter(e => e.status === 'error' || e.status === 'disconnected').length
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">System Integration</h1>
            <p className="text-muted-foreground">
              Monitor system connectivity and data flow status
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <ExportButton 
              data={{
                systems,
                endpoints,
                dataFlows,
                systemStats,
                endpointStats,
                generatedAt: new Date()
              }}
              filename="integration-status-report"
              title="Integration Status Report"
              variant="outline"
            />
            <Button variant="outline" onClick={refreshSystems} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Systems</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.total}</div>
              <p className="text-xs text-muted-foreground">
                {systemStats.online} online, {systemStats.warning} warnings
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Healthy Systems</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{systemStats.online}</div>
              <p className="text-xs text-muted-foreground">
                {((systemStats.online / systemStats.total) * 100).toFixed(0)}% uptime
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Endpoints</CardTitle>
              <Wifi className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{endpointStats.connected}</div>
              <p className="text-xs text-muted-foreground">
                of {endpointStats.total} connected
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Data Flows</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {dataFlows.filter(f => f.status === 'active').length}
              </div>
              <p className="text-xs text-muted-foreground">
                active of {dataFlows.length} total
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="systems" className="w-full">
          <TabsList>
            <TabsTrigger value="systems">System Status</TabsTrigger>
            <TabsTrigger value="endpoints">API Endpoints</TabsTrigger>
            <TabsTrigger value="dataflows">Data Flows</TabsTrigger>
          </TabsList>

          {/* Systems Tab */}
          <TabsContent value="systems" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>System Status Overview</CardTitle>
                  <div className="flex items-center space-x-2">
                    <label className="text-sm text-muted-foreground">Filter:</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-3 py-1 border border-border rounded-md text-sm"
                    >
                      <option value="all">All Categories</option>
                      <option value="core">Core Systems</option>
                      <option value="safety">Safety Systems</option>
                      <option value="monitoring">Monitoring</option>
                      <option value="communication">Communication</option>
                    </select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredSystems.map((system) => (
                    <div key={system.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(system.status)}
                        <div>
                          <div className="font-medium">{system.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {system.version} • Updated {new Date(system.lastUpdate).toLocaleTimeString()}
                          </div>
                          {system.issues && system.issues.length > 0 && (
                            <div className="text-sm text-red-600 mt-1">
                              {system.issues[0]}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <div className="text-sm font-medium">{system.uptime}% uptime</div>
                          {system.latency && (
                            <div className="text-sm text-muted-foreground">{system.latency}ms</div>
                          )}
                        </div>
                        <Badge variant={getStatusBadgeVariant(system.status)}>
                          {system.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Endpoints Tab */}
          <TabsContent value="endpoints" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints & Integrations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {endpoints.map((endpoint) => (
                    <div key={endpoint.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(endpoint.status)}
                        <div>
                          <div className="font-medium">{endpoint.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {endpoint.type.toUpperCase()} • {endpoint.url || 'Internal'}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Last checked: {new Date(endpoint.lastCheck).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <div className="text-sm font-medium">{endpoint.successRate}% success</div>
                          <div className="text-sm text-muted-foreground">
                            {endpoint.responseTime}ms response
                          </div>
                          {endpoint.errorCount > 0 && (
                            <div className="text-sm text-red-600">
                              {endpoint.errorCount} errors
                            </div>
                          )}
                        </div>
                        <Badge variant={getStatusBadgeVariant(endpoint.status)}>
                          {endpoint.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Flows Tab */}
          <TabsContent value="dataflows" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Data Flow Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dataFlows.map((flow) => (
                    <div key={flow.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(flow.status)}
                        <div>
                          <div className="font-medium">{flow.source} → {flow.destination}</div>
                          <div className="text-sm text-muted-foreground">
                            {flow.dataType} • {flow.volume} records/min
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Last transfer: {new Date(flow.lastTransfer).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {flow.volume > 0 ? `${flow.volume} records/min` : 'No data'}
                          </div>
                        </div>
                        <Badge variant={getStatusBadgeVariant(flow.status)}>
                          {flow.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Data Flow Diagram */}
            <Card>
              <CardHeader>
                <CardTitle>System Architecture Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-6">
                  <div className="text-center text-muted-foreground">
                    <Activity className="h-12 w-12 mx-auto mb-4" />
                    <p>System architecture diagram would be displayed here</p>
                    <p className="text-sm mt-2">
                      Visual representation of data flows between integrated systems
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}