'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth-store'
import { useDashboardStore } from '@/store/dashboard-store'
import { useApi, useWebSocket } from '@/hooks/useApi'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Train, 
  Clock, 
  TrendingUp, 
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Users,
  RefreshCw
} from 'lucide-react'
import { ExportButton } from '@/components/ui/export-button'

export default function DashboardPage() {
  const { isAuthenticated, user } = useAuthStore()
  const { 
    kpis, 
    alerts, 
    systemStatus, 
    loading, 
    error,
    setKpis, 
    setAlerts, 
    setSystemStatus, 
    setLoading, 
    setError,
    updateLastUpdated 
  } = useDashboardStore()
  
  const { apiCall } = useApi()
  const router = useRouter()

  // Initialize WebSocket simulation
  useWebSocket()

  const loadDashboardData = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      // Load KPIs, alerts, and system status in parallel
      const [kpisResponse, alertsResponse, systemsResponse] = await Promise.all([
        apiCall('/kpis'),
        apiCall('/alerts?acknowledged=false'),
        apiCall('/systems')
      ])

      setKpis(kpisResponse.data)
      setAlerts(alertsResponse.data)
      setSystemStatus(systemsResponse.data)
      updateLastUpdated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }, [apiCall, setKpis, setAlerts, setSystemStatus, setLoading, setError, updateLastUpdated])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
    
    loadDashboardData()
  }, [isAuthenticated, router, loadDashboardData])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  const kpiCards = [
    {
      title: 'Current Throughput',
      value: kpis?.throughput.current || 0,
      unit: kpis?.throughput.unit || 'trains/hour',
      target: kpis?.throughput.target || 0,
      icon: Train,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Average Delay',
      value: kpis?.avgDelay.current || 0,
      unit: kpis?.avgDelay.unit || 'minutes',
      target: kpis?.avgDelay.target || 0,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      title: 'On-Time Performance',
      value: kpis?.onTimePercentage.current || 0,
      unit: '%',
      target: kpis?.onTimePercentage.target || 0,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Section Utilization',
      value: kpis?.sectionUtilization.current || 0,
      unit: '%',
      target: kpis?.sectionUtilization.target || 0,
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  const getSeverityBadge = (severity: 'INFO' | 'WARNING' | 'CRITICAL') => {
    switch (severity) {
      case 'INFO': return 'success'
      case 'WARNING': return 'warning'  
      case 'CRITICAL': return 'danger'
    }
  }

  const getSeverityIcon = (severity: 'INFO' | 'WARNING' | 'CRITICAL') => {
    switch (severity) {
      case 'INFO': return CheckCircle
      case 'WARNING': return AlertTriangle
      case 'CRITICAL': return XCircle
    }
  }

  if (loading && !kpis) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="text-red-800 dark:text-red-200">{error}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={loadDashboardData}
                className="text-red-600 hover:text-red-700"
              >
                <RefreshCw className="w-4 h-4 mr-1" />
                Retry
              </Button>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">
                Welcome back, {user?.name}
              </h1>
              <p className="text-blue-100 mt-1">
                Railway Operations Dashboard - {user?.station || 'Central Control'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <ExportButton 
                data={{
                  kpis,
                  alerts,
                  systemStatus,
                  generatedAt: new Date()
                }}
                filename="dashboard-report"
                title="Dashboard Report"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              />
              <div className="text-right">
                <div className="text-3xl font-bold">
                  {new Date().toLocaleTimeString('en-IN', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    hour12: false 
                  })}
                </div>
                <div className="text-blue-200 text-sm">
                  {new Date().toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long'
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiCards.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {kpi.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                  <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {kpi.value}
                  <span className="text-sm font-normal text-gray-500 ml-1">
                    {kpi.unit}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Target: {kpi.target}{kpi.unit === '%' ? '%' : ` ${kpi.unit}`}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alerts Panel */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Live Alerts & Notifications</CardTitle>
                  <CardDescription>
                    Real-time system alerts and operational updates
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={loadDashboardData}
                  disabled={loading}
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {alerts.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
                    <p>No active alerts</p>
                  </div>
                ) : (
                  alerts.slice(0, 5).map((alert) => {
                    const SeverityIcon = getSeverityIcon(alert.severity)
                    return (
                      <div key={alert.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                        <div className={`p-2 rounded-full ${
                          alert.severity === 'CRITICAL' ? 'bg-red-100 dark:bg-red-900/20' :
                          alert.severity === 'WARNING' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                          'bg-green-100 dark:bg-green-900/20'
                        }`}>
                          <SeverityIcon className={`w-4 h-4 ${
                            alert.severity === 'CRITICAL' ? 'text-red-600' :
                            alert.severity === 'WARNING' ? 'text-yellow-600' :
                            'text-green-600'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                              {alert.title}
                            </h4>
                            <Badge variant={getSeverityBadge(alert.severity)}>
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {alert.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(alert.timestamp).toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>
                    )
                  })
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats & Mini Map */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Active Trains</span>
                    <span className="font-medium">156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Connected Systems</span>
                    <span className="font-medium">
                      {systemStatus.filter(s => s.status === 'CONNECTED').length}/{systemStatus.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Pending Alerts</span>
                    <span className="font-medium">{alerts.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Controllers Online</span>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-green-600" />
                      <span className="font-medium">12</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mini Railway Map</CardTitle>
                <CardDescription>Live train positions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-sm">
                    Interactive map will be implemented
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}