'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Clock, Users, Zap, Download, Filter, RefreshCw } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { ExportButton } from '@/components/ui/export-button'

interface PerformanceMetric {
  id: string
  name: string
  value: number
  unit: string
  change: number
  trend: 'up' | 'down' | 'stable'
  target?: number
}

interface DelayData {
  station: string
  avgDelay: number
  incidents: number
  onTimePerformance: number
}

interface ThroughputData {
  hour: string
  trains: number
  passengers: number
  cargo: number
}

interface EfficiencyData {
  category: string
  score: number
  target: number
}

export default function PerformancePage() {
  const { user } = useAuthStore()
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')
  const [selectedMetric, setSelectedMetric] = useState('punctuality')
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([])
  const [delayData, setDelayData] = useState<DelayData[]>([])
  const [throughputData, setThroughputData] = useState<ThroughputData[]>([])
  const [efficiencyData, setEfficiencyData] = useState<EfficiencyData[]>([])

  useEffect(() => {
    // Simulate fetching performance data
    const fetchData = () => {
      const mockMetrics: PerformanceMetric[] = [
        {
          id: 'punctuality',
          name: 'On-Time Performance',
          value: 87.5,
          unit: '%',
          change: 2.3,
          trend: 'up',
          target: 90
        },
        {
          id: 'throughput',
          name: 'Daily Throughput',
          value: 1247,
          unit: 'trains',
          change: -1.2,
          trend: 'down',
          target: 1300
        },
        {
          id: 'efficiency',
          name: 'Fuel Efficiency',
          value: 92.8,
          unit: '%',
          change: 0.8,
          trend: 'up',
          target: 95
        },
        {
          id: 'satisfaction',
          name: 'Passenger Satisfaction',
          value: 4.2,
          unit: '/5',
          change: 0.1,
          trend: 'up',
          target: 4.5
        },
        {
          id: 'utilization',
          name: 'Track Utilization',
          value: 78.5,
          unit: '%',
          change: 1.5,
          trend: 'up',
          target: 80
        },
        {
          id: 'incidents',
          name: 'Safety Incidents',
          value: 3,
          unit: 'incidents',
          change: -2,
          trend: 'down',
          target: 0
        }
      ]

      const mockDelayData: DelayData[] = [
        { station: 'New Delhi', avgDelay: 12, incidents: 5, onTimePerformance: 85 },
        { station: 'Mumbai Central', avgDelay: 18, incidents: 8, onTimePerformance: 78 },
        { station: 'Chennai Central', avgDelay: 8, incidents: 3, onTimePerformance: 92 },
        { station: 'Kolkata', avgDelay: 15, incidents: 6, onTimePerformance: 82 },
        { station: 'Bangalore', avgDelay: 10, incidents: 4, onTimePerformance: 88 },
        { station: 'Hyderabad', avgDelay: 22, incidents: 9, onTimePerformance: 75 },
        { station: 'Pune', avgDelay: 6, incidents: 2, onTimePerformance: 94 },
        { station: 'Ahmedabad', avgDelay: 14, incidents: 5, onTimePerformance: 86 }
      ]

      const mockThroughputData: ThroughputData[] = [
        { hour: '00:00', trains: 45, passengers: 12000, cargo: 2800 },
        { hour: '04:00', trains: 32, passengers: 8500, cargo: 3200 },
        { hour: '08:00', trains: 78, passengers: 28000, cargo: 1900 },
        { hour: '12:00', trains: 65, passengers: 22000, cargo: 2400 },
        { hour: '16:00', trains: 82, passengers: 31000, cargo: 1600 },
        { hour: '20:00', trains: 71, passengers: 26000, cargo: 2100 }
      ]

      const mockEfficiencyData: EfficiencyData[] = [
        { category: 'Punctuality', score: 87, target: 90 },
        { category: 'Energy', score: 93, target: 95 },
        { category: 'Capacity', score: 78, target: 85 },
        { category: 'Safety', score: 96, target: 98 },
        { category: 'Cost', score: 84, target: 88 }
      ]

      setMetrics(mockMetrics)
      setDelayData(mockDelayData)
      setThroughputData(mockThroughputData)
      setEfficiencyData(mockEfficiencyData)
    }

    fetchData()
  }, [selectedTimeRange])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />
      default: return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600'
      case 'down': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const pieColors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1']

  const DelayAnalysis = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Delay Distribution by Station</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={delayData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="station" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="avgDelay" fill="#ef4444" name="Avg Delay (min)" />
              <Bar dataKey="onTimePerformance" fill="#22c55e" name="On-Time %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Delay Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={delayData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ station, incidents }) => `${station}: ${incidents}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="incidents"
                >
                  {delayData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {delayData.slice(0, 5).map((station) => (
                <div key={station.station} className="flex items-center justify-between">
                  <div className="font-medium">{station.station}</div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={station.onTimePerformance >= 90 ? 'default' : 'destructive'}>
                      {station.onTimePerformance}%
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {station.avgDelay}m avg delay
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const ThroughputAnalysis = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Daily Throughput Pattern</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={throughputData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="trains" stroke="#8884d8" name="Trains" />
              <Line type="monotone" dataKey="passengers" stroke="#82ca9d" name="Passengers (k)" />
              <Line type="monotone" dataKey="cargo" stroke="#ffc658" name="Cargo (tons)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Peak Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Peak Hour</span>
                <span className="font-medium">16:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Max Trains/Hour</span>
                <span className="font-medium">82</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Peak Passengers</span>
                <span className="font-medium">31,000</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Totals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Trains</span>
                <span className="font-medium">1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Passengers</span>
                <span className="font-medium">458,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Cargo</span>
                <span className="font-medium">12,800 tons</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Efficiency Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg Load Factor</span>
                <span className="font-medium">78%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Turnaround Time</span>
                <span className="font-medium">12.5 min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Energy per km</span>
                <span className="font-medium">2.1 kWh</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const EfficiencyAnalysis = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Efficiency Scorecard</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="score" fill="#22c55e" name="Current Score" />
              <Bar dataKey="target" fill="#94a3b8" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {efficiencyData.map((item) => (
          <Card key={item.category}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{item.category}</span>
                <Badge variant={item.score >= item.target ? 'default' : 'destructive'}>
                  {item.score >= item.target ? 'Target Met' : 'Below Target'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Current Score</span>
                  <span className="font-bold text-lg">{item.score}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Target</span>
                  <span className="font-medium">{item.target}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      item.score >= item.target ? 'bg-green-500' : 'bg-yellow-500'
                    }`}
                    style={{ width: `${(item.score / item.target) * 100}%` }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {item.score >= item.target 
                    ? `${item.score - item.target}% above target`
                    : `${item.target - item.score}% below target`
                  }
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Performance Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor system performance and operational efficiency
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="px-3 py-2 border border-border rounded-md"
            >
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <ExportButton 
              data={{
                metrics,
                delayData,
                throughputData,
                efficiencyData,
                timeRange: selectedTimeRange,
                generatedAt: new Date()
              }}
              filename="performance-report"
              title="Performance Report"
            />
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric) => (
            <Card key={metric.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                {getTrendIcon(metric.trend)}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metric.value}{metric.unit}
                </div>
                <p className={`text-xs ${getTrendColor(metric.trend)}`}>
                  {metric.change > 0 ? '+' : ''}{metric.change}% from last period
                </p>
                {metric.target && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Target: {metric.target}{metric.unit}</span>
                      <span>
                        {((metric.value / metric.target) * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1 mt-1">
                      <div 
                        className={`h-1 rounded-full transition-all duration-300 ${
                          metric.value >= metric.target ? 'bg-green-500' : 'bg-yellow-500'
                        }`}
                        style={{ 
                          width: `${Math.min((metric.value / metric.target) * 100, 100)}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Analysis */}
        <Card>
          <CardHeader>
            <Tabs value={selectedMetric} onValueChange={setSelectedMetric}>
              <TabsList>
                <TabsTrigger value="punctuality">Punctuality</TabsTrigger>
                <TabsTrigger value="throughput">Throughput</TabsTrigger>
                <TabsTrigger value="efficiency">Efficiency</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedMetric} className="w-full">
              <TabsContent value="punctuality" className="mt-6">
                <DelayAnalysis />
              </TabsContent>
              <TabsContent value="throughput" className="mt-6">
                <ThroughputAnalysis />
              </TabsContent>
              <TabsContent value="efficiency" className="mt-6">
                <EfficiencyAnalysis />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}