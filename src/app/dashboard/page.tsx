'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, TrendingDown, TrendingUp, Calendar, Target } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO, differenceInDays } from 'date-fns'

interface CheckIn {
  id: number
  timestamp: string
  dizziness: number
  visualSensitivity: number
  anxiety: number
  triggers: string[]
  sleepHours?: number | null
  screenMinutes?: number | null
  notes?: string | null
}

export default function DashboardPage() {
  const [checkins, setCheckins] = useState<CheckIn[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('checkins')
    if (stored) {
      const data = JSON.parse(stored)
      setCheckins(data.sort((a: CheckIn, b: CheckIn) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      ))
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your progress...</p>
        </div>
      </div>
    )
  }

  // Calculate stats
  const totalCheckins = checkins.length
  const avgDizziness = checkins.length > 0
    ? (checkins.reduce((sum, c) => sum + c.dizziness, 0) / checkins.length).toFixed(1)
    : 0
  const avgVisualSensitivity = checkins.length > 0
    ? (checkins.reduce((sum, c) => sum + c.visualSensitivity, 0) / checkins.length).toFixed(1)
    : 0
  const avgAnxiety = checkins.length > 0
    ? (checkins.reduce((sum, c) => sum + c.anxiety, 0) / checkins.length).toFixed(1)
    : 0

  // Calculate streak
  const calculateStreak = () => {
    if (checkins.length === 0) return 0

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    let streak = 0
    const sortedCheckins = [...checkins].sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )

    // Check if there's a check-in today or yesterday
    const lastCheckin = new Date(sortedCheckins[0].timestamp)
    lastCheckin.setHours(0, 0, 0, 0)
    const daysDiff = differenceInDays(today, lastCheckin)

    if (daysDiff > 1) return 0 // Streak broken

    // Count consecutive days
    const checkinDates = new Set(
      sortedCheckins.map(c => {
        const d = new Date(c.timestamp)
        d.setHours(0, 0, 0, 0)
        return d.getTime()
      })
    )

    let currentDate = new Date(today)
    while (checkinDates.has(currentDate.getTime())) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    }

    return streak
  }

  const streak = calculateStreak()

  // Prepare chart data
  const chartData = checkins.map(c => ({
    date: format(parseISO(c.timestamp), 'MMM d'),
    dizziness: c.dizziness,
    visual: c.visualSensitivity,
    anxiety: c.anxiety,
  }))

  // Calculate trigger insights
  const triggerCounts: { [key: string]: number } = {}
  checkins.forEach(c => {
    c.triggers.forEach(trigger => {
      triggerCounts[trigger] = (triggerCounts[trigger] || 0) + 1
    })
  })
  const topTriggers = Object.entries(triggerCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  // Calculate trends
  const calculateTrend = (metric: 'dizziness' | 'visualSensitivity' | 'anxiety') => {
    if (checkins.length < 2) return 'neutral'
    const recent = checkins.slice(-3)
    const older = checkins.slice(-6, -3)
    if (older.length === 0) return 'neutral'

    const recentAvg = recent.reduce((sum, c) => sum + c[metric], 0) / recent.length
    const olderAvg = older.reduce((sum, c) => sum + c[metric], 0) / older.length

    if (recentAvg < olderAvg - 0.5) return 'improving'
    if (recentAvg > olderAvg + 0.5) return 'worsening'
    return 'stable'
  }

  const dizzinessTrend = calculateTrend('dizziness')
  const visualTrend = calculateTrend('visualSensitivity')
  const anxietyTrend = calculateTrend('anxiety')

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-slate-900">My Progress</h1>
          <p className="text-slate-600 mt-2">Track your symptom patterns over time</p>
        </div>

        {checkins.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">📊</div>
              <h2 className="text-2xl font-semibold mb-2">No Data Yet</h2>
              <p className="text-slate-600 mb-6">
                Complete your first check-in to start tracking your symptoms and seeing insights.
              </p>
              <Link href="/checkin">
                <Button size="lg">
                  Start First Check-In
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Streak Card */}
              <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium opacity-90 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Current Streak
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{streak}</span>
                    <span className="text-lg opacity-90">days</span>
                  </div>
                  <p className="text-sm opacity-75 mt-1">
                    {streak > 0 ? 'Keep it up!' : 'Start your streak today!'}
                  </p>
                </CardContent>
              </Card>

              {/* Total Check-ins */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Total Check-Ins
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-slate-900">{totalCheckins}</div>
                  <p className="text-sm text-slate-500 mt-1">Entries logged</p>
                </CardContent>
              </Card>

              {/* Avg Dizziness */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    Avg Dizziness
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-bold text-blue-600">{avgDizziness}</span>
                    {dizzinessTrend === 'improving' && <TrendingDown className="h-6 w-6 text-green-600" />}
                    {dizzinessTrend === 'worsening' && <TrendingUp className="h-6 w-6 text-red-600" />}
                  </div>
                  <p className="text-sm text-slate-500 mt-1">Out of 10</p>
                </CardContent>
              </Card>

              {/* Avg Anxiety */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    Avg Anxiety
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-bold text-amber-600">{avgAnxiety}</span>
                    {anxietyTrend === 'improving' && <TrendingDown className="h-6 w-6 text-green-600" />}
                    {anxietyTrend === 'worsening' && <TrendingUp className="h-6 w-6 text-red-600" />}
                  </div>
                  <p className="text-sm text-slate-500 mt-1">Out of 10</p>
                </CardContent>
              </Card>
            </div>

            {/* Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Symptom Trends</CardTitle>
                <p className="text-sm text-slate-600">Track how your symptoms change over time</p>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="date"
                      stroke="#64748b"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      domain={[0, 10]}
                      stroke="#64748b"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="dizziness"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Dizziness"
                      dot={{ fill: '#3b82f6', r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="visual"
                      stroke="#a855f7"
                      strokeWidth={2}
                      name="Visual Sensitivity"
                      dot={{ fill: '#a855f7', r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="anxiety"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      name="Anxiety"
                      dot={{ fill: '#f59e0b', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trigger Insights */}
            <Card>
              <CardHeader>
                <CardTitle>Top Triggers</CardTitle>
                <p className="text-sm text-slate-600">Most frequently reported triggers</p>
              </CardHeader>
              <CardContent>
                {topTriggers.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No triggers reported yet</p>
                ) : (
                  <div className="space-y-3">
                    {topTriggers.map(([trigger, count]) => {
                      const percentage = ((count / checkins.length) * 100).toFixed(0)
                      return (
                        <div key={trigger} className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-slate-900 capitalize">
                                {trigger.replace(/_/g, ' ')}
                              </span>
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary">{count} times</Badge>
                                <span className="text-sm text-slate-600">{percentage}%</span>
                              </div>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Link href="/checkin" className="flex-1">
                <Button size="lg" className="w-full">
                  New Check-In
                </Button>
              </Link>
              <Link href="/" className="flex-1">
                <Button size="lg" variant="outline" className="w-full">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
