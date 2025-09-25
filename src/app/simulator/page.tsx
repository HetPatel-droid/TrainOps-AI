'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Play, RotateCcw, Settings, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { ExportButton } from '@/components/ui/export-button'

interface SimulationScenario {
  id: string
  name: string
  description: string
  parameters: Record<string, any>
  isRunning: boolean
  results?: SimulationResult
}

interface SimulationResult {
  totalDelay: number
  delayReduction: number
  throughputImprovement: number
  fuelSavings: number
  passengerSatisfaction: number
  conflictsResolved: number
  recommendations: string[]
  timeline: TimelineEvent[]
}

interface TimelineEvent {
  time: string
  event: string
  impact: 'positive' | 'negative' | 'neutral'
  details: string
}

interface SimulationParameter {
  key: string
  label: string
  type: 'number' | 'select' | 'boolean'
  value: any
  options?: { label: string; value: any }[]
  min?: number
  max?: number
  step?: number
}

export default function SimulatorPage() {
  const { user } = useAuthStore()
  const [activeScenario, setActiveScenario] = useState<SimulationScenario | null>(null)
  const [scenarios, setScenarios] = useState<SimulationScenario[]>([])
  const [simulationParameters, setSimulationParameters] = useState<SimulationParameter[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Initialize default scenarios
    const defaultScenarios: SimulationScenario[] = [
      {
        id: 'delay-optimization',
        name: 'Delay Optimization',
        description: 'Optimize train schedules to minimize cascading delays during peak hours',
        parameters: {
          timeWindow: '3-hours',
          delayThreshold: 15,
          reschedulingEnabled: true,
          priorityWeighting: 'passenger-first'
        },
        isRunning: false
      },
      {
        id: 'platform-efficiency',
        name: 'Platform Efficiency',
        description: 'Maximize platform utilization and reduce turnaround times',
        parameters: {
          platformCount: 5,
          turnaroundTime: 10,
          simultaneousOperations: true,
          maintenanceWindows: 2
        },
        isRunning: false
      },
      {
        id: 'emergency-response',
        name: 'Emergency Response',
        description: 'Simulate response to track blockage and service disruption',
        parameters: {
          blockageDuration: 120,
          affectedRoutes: ['Route-A', 'Route-B'],
          alternativeRouting: true,
          passengerNotification: true
        },
        isRunning: false
      }
    ]

    const defaultParameters: SimulationParameter[] = [
      {
        key: 'timeWindow',
        label: 'Simulation Time Window',
        type: 'select',
        value: '3-hours',
        options: [
          { label: '1 Hour', value: '1-hour' },
          { label: '3 Hours', value: '3-hours' },
          { label: '6 Hours', value: '6-hours' },
          { label: '12 Hours', value: '12-hours' },
          { label: '24 Hours', value: '24-hours' }
        ]
      },
      {
        key: 'delayThreshold',
        label: 'Delay Threshold (minutes)',
        type: 'number',
        value: 15,
        min: 5,
        max: 60,
        step: 5
      },
      {
        key: 'passengerLoad',
        label: 'Average Passenger Load (%)',
        type: 'number',
        value: 75,
        min: 0,
        max: 100,
        step: 5
      },
      {
        key: 'weatherConditions',
        label: 'Weather Conditions',
        type: 'select',
        value: 'normal',
        options: [
          { label: 'Normal', value: 'normal' },
          { label: 'Light Rain', value: 'light-rain' },
          { label: 'Heavy Rain', value: 'heavy-rain' },
          { label: 'Fog', value: 'fog' },
          { label: 'Extreme Weather', value: 'extreme' }
        ]
      },
      {
        key: 'reschedulingEnabled',
        label: 'Enable Dynamic Rescheduling',
        type: 'boolean',
        value: true
      }
    ]

    setScenarios(defaultScenarios)
    setSimulationParameters(defaultParameters)
    setActiveScenario(defaultScenarios[0])
  }, [])

  const runSimulation = async () => {
    if (!activeScenario) return

    setIsRunning(true)
    setProgress(0)

    // Simulate running the scenario with progress updates
    const steps = 10
    for (let i = 0; i <= steps; i++) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setProgress((i / steps) * 100)
    }

    // Generate mock results
    const mockResults: SimulationResult = {
      totalDelay: Math.floor(Math.random() * 500) + 100,
      delayReduction: Math.floor(Math.random() * 40) + 10,
      throughputImprovement: Math.floor(Math.random() * 30) + 5,
      fuelSavings: Math.floor(Math.random() * 20) + 5,
      passengerSatisfaction: Math.floor(Math.random() * 15) + 80,
      conflictsResolved: Math.floor(Math.random() * 8) + 2,
      recommendations: [
        'Implement dynamic platform allocation',
        'Adjust departure times during peak hours',
        'Increase buffer time for high-priority trains',
        'Optimize maintenance windows'
      ],
      timeline: [
        {
          time: '09:00',
          event: 'Simulation started',
          impact: 'neutral',
          details: 'Baseline conditions established'
        },
        {
          time: '09:15',
          event: 'Delay detected on Route A',
          impact: 'negative',
          details: '15-minute delay on Express train T1001'
        },
        {
          time: '09:18',
          event: 'Dynamic rescheduling triggered',
          impact: 'positive',
          details: 'Alternative platform assigned to T1002'
        },
        {
          time: '09:25',
          event: 'Conflict resolved',
          impact: 'positive',
          details: 'Platform utilization optimized'
        },
        {
          time: '09:45',
          event: 'Schedule normalized',
          impact: 'positive',
          details: 'All trains back on optimal schedule'
        }
      ]
    }

    setActiveScenario({
      ...activeScenario,
      results: mockResults,
      isRunning: false
    })

    setIsRunning(false)
    setProgress(0)
  }

  const resetSimulation = () => {
    if (activeScenario) {
      setActiveScenario({
        ...activeScenario,
        results: undefined,
        isRunning: false
      })
    }
    setProgress(0)
  }

  const updateParameter = (key: string, value: any) => {
    setSimulationParameters(prev =>
      prev.map(param =>
        param.key === key ? { ...param, value } : param
      )
    )
  }

  const ParameterControls = () => (
    <div className="space-y-4">
      {simulationParameters.map((param) => (
        <div key={param.key} className="space-y-2">
          <label className="text-sm font-medium">{param.label}</label>
          {param.type === 'number' && (
            <input
              type="number"
              min={param.min}
              max={param.max}
              step={param.step}
              value={param.value}
              onChange={(e) => updateParameter(param.key, Number(e.target.value))}
              className="w-full px-3 py-2 border border-border rounded-md"
            />
          )}
          {param.type === 'select' && (
            <select
              value={param.value}
              onChange={(e) => updateParameter(param.key, e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md"
            >
              {param.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
          {param.type === 'boolean' && (
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={param.value}
                onChange={(e) => updateParameter(param.key, e.target.checked)}
                className="rounded"
              />
              <span className="text-sm">Enable</span>
            </label>
          )}
        </div>
      ))}
    </div>
  )

  const ResultsDisplay = ({ results }: { results: SimulationResult }) => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              -{results.delayReduction}%
            </div>
            <div className="text-sm text-muted-foreground">Delay Reduction</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              +{results.throughputImprovement}%
            </div>
            <div className="text-sm text-muted-foreground">Throughput</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {results.passengerSatisfaction}%
            </div>
            <div className="text-sm text-muted-foreground">Satisfaction</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">
              {results.conflictsResolved}
            </div>
            <div className="text-sm text-muted-foreground">Conflicts Resolved</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-emerald-600">
              -{results.fuelSavings}%
            </div>
            <div className="text-sm text-muted-foreground">Fuel Savings</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">
              {results.totalDelay}m
            </div>
            <div className="text-sm text-muted-foreground">Total Delay</div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Simulation Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {results.timeline.map((event, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {event.impact === 'positive' && <CheckCircle className="h-5 w-5 text-green-500" />}
                  {event.impact === 'negative' && <AlertCircle className="h-5 w-5 text-red-500" />}
                  {event.impact === 'neutral' && <Clock className="h-5 w-5 text-gray-500" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{event.time}</span>
                    <span className="text-muted-foreground">•</span>
                    <span>{event.event}</span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {event.details}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {results.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-blue-500" />
                <span className="text-sm">{recommendation}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">What-If Simulator</h1>
            <p className="text-muted-foreground">
              Test different scenarios and optimize railway operations
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <ExportButton 
              data={{
                scenarios,
                activeScenario,
                simulationResult: activeScenario?.results,
                parameters: activeScenario?.parameters,
                generatedAt: new Date()
              }}
              filename="simulation-report"
              title="Simulation Report"
              variant="outline"
            />
            <Button variant="outline" onClick={resetSimulation}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button 
              onClick={runSimulation} 
              disabled={isRunning || !activeScenario}
            >
              <Play className="h-4 w-4 mr-2" />
              {isRunning ? 'Running...' : 'Run Simulation'}
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        {isRunning && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Running Simulation</span>
                    <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Scenario Selection */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Scenarios</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-2">
                  {scenarios.map((scenario) => (
                    <button
                      key={scenario.id}
                      onClick={() => setActiveScenario(scenario)}
                      className={`w-full text-left p-4 hover:bg-muted transition-colors ${
                        activeScenario?.id === scenario.id ? 'bg-muted' : ''
                      }`}
                    >
                      <div className="font-medium">{scenario.name}</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {scenario.description}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  <Settings className="h-4 w-4 inline mr-2" />
                  Parameters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ParameterControls />
              </CardContent>
            </Card>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  {activeScenario?.name || 'Select a Scenario'}
                </CardTitle>
                {activeScenario && (
                  <p className="text-muted-foreground">
                    {activeScenario.description}
                  </p>
                )}
              </CardHeader>
              <CardContent>
                {activeScenario?.results ? (
                  <ResultsDisplay results={activeScenario.results} />
                ) : (
                  <div className="text-center py-12">
                    <div className="text-muted-foreground mb-4">
                      {activeScenario ? 
                        'Configure parameters and click "Run Simulation" to see results' :
                        'Select a scenario to get started'
                      }
                    </div>
                    {activeScenario && (
                      <Button onClick={runSimulation} disabled={isRunning}>
                        <Play className="h-4 w-4 mr-2" />
                        Run Simulation
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}