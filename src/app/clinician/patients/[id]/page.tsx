'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Download, TrendingDown, TrendingUp, Calendar, Target } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

// Mock patient data (same as clinician dashboard)
const mockPatients = [
  {
    id: 1,
    name: 'Sarah Johnson',
    age: 34,
    email: 'sarah.j@example.com',
    phone: '(555) 123-4567',
    lastCheckIn: '2 hours ago',
    streak: 12,
    avgDizziness: 6.2,
    avgVisual: 5.8,
    avgAnxiety: 4.8,
    trend: 'improving',
    riskLevel: 'low',
    totalCheckIns: 28,
    chartData: [
      { date: 'Jan 1', dizziness: 8, visual: 7, anxiety: 6 },
      { date: 'Jan 3', dizziness: 7, visual: 7, anxiety: 5 },
      { date: 'Jan 5', dizziness: 6, visual: 6, anxiety: 5 },
      { date: 'Jan 7', dizziness: 6, visual: 5, anxiety: 4 },
      { date: 'Jan 9', dizziness: 5, visual: 5, anxiety: 4 },
      { date: 'Jan 11', dizziness: 6, visual: 6, anxiety: 5 },
      { date: 'Jan 13', dizziness: 5, visual: 5, anxiety: 4 },
    ],
    topTriggers: [
      { name: 'Screen Time', count: 18, percentage: 64 },
      { name: 'Poor Sleep', count: 15, percentage: 54 },
      { name: 'Stress', count: 12, percentage: 43 },
      { name: 'Weather', count: 8, percentage: 29 },
    ],
    recentNotes: [
      { date: 'Jan 13', note: 'Tried reducing screen time before bed - felt better in the morning' },
      { date: 'Jan 10', note: 'Busy day at work, symptoms increased in afternoon' },
      { date: 'Jan 7', note: 'Started new sleep routine, 8 hours of sleep' },
    ]
  },
  {
    id: 2,
    name: 'Michael Chen',
    age: 42,
    email: 'michael.c@example.com',
    phone: '(555) 234-5678',
    lastCheckIn: '1 day ago',
    streak: 5,
    avgDizziness: 7.5,
    avgVisual: 6.9,
    avgAnxiety: 8.1,
    trend: 'stable',
    riskLevel: 'moderate',
    totalCheckIns: 15,
    chartData: [
      { date: 'Jan 1', dizziness: 7, visual: 7, anxiety: 8 },
      { date: 'Jan 3', dizziness: 8, visual: 7, anxiety: 9 },
      { date: 'Jan 5', dizziness: 7, visual: 6, anxiety: 8 },
      { date: 'Jan 7', dizziness: 8, visual: 7, anxiety: 8 },
      { date: 'Jan 9', dizziness: 7, visual: 7, anxiety: 7 },
    ],
    topTriggers: [
      { name: 'Anxiety', count: 12, percentage: 80 },
      { name: 'Driving', count: 10, percentage: 67 },
      { name: 'Motion', count: 8, percentage: 53 },
    ],
    recentNotes: [
      { date: 'Jan 12', note: 'Long commute triggered symptoms' },
      { date: 'Jan 8', note: 'Trying meditation exercises' },
    ]
  },
  // Add more patients as needed
]

export default function PatientDetailPage() {
  const params = useParams()
  const patientId = parseInt(params.id as string)
  const patient = mockPatients.find(p => p.id === patientId) || mockPatients[0]

  const handleExportReport = () => {
    // Create a simple text report
    const report = `
VESTIBULAR AI - PATIENT REPORT
${new Date().toLocaleDateString()}

PATIENT INFORMATION
Name: ${patient.name}
Age: ${patient.age}
Email: ${patient.email}
Phone: ${patient.phone}

SUMMARY
Total Check-Ins: ${patient.totalCheckIns}
Current Streak: ${patient.streak} days
Last Check-In: ${patient.lastCheckIn}
Risk Level: ${patient.riskLevel.toUpperCase()}
Trend: ${patient.trend.toUpperCase()}

AVERAGE SYMPTOMS (0-10 scale)
Dizziness: ${patient.avgDizziness}
Visual Sensitivity: ${patient.avgVisual}
Anxiety: ${patient.avgAnxiety}

TOP TRIGGERS
${patient.topTriggers.map((t, i) => `${i + 1}. ${t.name} - ${t.percentage}% of check-ins`).join('\n')}

RECENT NOTES
${patient.recentNotes.map(n => `${n.date}: ${n.note}`).join('\n')}

---
This is a demo report from Vestibular AI prototype.
Not for actual clinical use.
    `.trim()

    // Download as text file
    const blob = new Blob([report], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${patient.name.replace(' ', '_')}_Report_${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/clinician">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Patient List
            </Button>
          </Link>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-2xl">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">{patient.name}</h1>
                <p className="text-slate-600">Age {patient.age} • {patient.email}</p>
              </div>
            </div>
            <Button onClick={handleExportReport} size="lg">
              <Download className="mr-2 h-5 w-5" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Risk Badge */}
        <div className="mb-6">
          <Badge
            variant={
              patient.riskLevel === 'high' ? 'destructive' :
              patient.riskLevel === 'moderate' ? 'secondary' :
              'outline'
            }
            className="text-sm px-4 py-2"
          >
            {patient.riskLevel === 'high' && '⚠️ HIGH RISK - Needs Immediate Attention'}
            {patient.riskLevel === 'moderate' && '⚡ MODERATE RISK - Monitor Closely'}
            {patient.riskLevel === 'low' && '✓ LOW RISK - Stable Progress'}
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Current Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{patient.streak}</div>
              <p className="text-sm text-slate-500 mt-1">consecutive days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Target className="h-4 w-4" />
                Total Check-Ins
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{patient.totalCheckIns}</div>
              <p className="text-sm text-slate-500 mt-1">entries logged</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Avg Dizziness
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-blue-600">{patient.avgDizziness}</span>
                {patient.trend === 'improving' && <TrendingDown className="h-6 w-6 text-green-600" />}
                {patient.trend === 'worsening' && <TrendingUp className="h-6 w-6 text-red-600" />}
              </div>
              <p className="text-sm text-slate-500 mt-1">out of 10</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Avg Anxiety
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-amber-600">{patient.avgAnxiety}</span>
                {patient.trend === 'improving' && <TrendingDown className="h-6 w-6 text-green-600" />}
                {patient.trend === 'worsening' && <TrendingUp className="h-6 w-6 text-red-600" />}
              </div>
              <p className="text-sm text-slate-500 mt-1">out of 10</p>
            </CardContent>
          </Card>
        </div>

        {/* Symptom Trend Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Symptom Progression</CardTitle>
            <p className="text-sm text-slate-600">Track symptom changes over time</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={patient.chartData}>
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
                  strokeWidth={3}
                  name="Dizziness"
                  dot={{ fill: '#3b82f6', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="visual"
                  stroke="#a855f7"
                  strokeWidth={3}
                  name="Visual Sensitivity"
                  dot={{ fill: '#a855f7', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="anxiety"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  name="Anxiety"
                  dot={{ fill: '#f59e0b', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Triggers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Triggers</CardTitle>
              <p className="text-sm text-slate-600">Most frequent symptom triggers</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patient.topTriggers.map((trigger, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-900">{trigger.name}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{trigger.count}x</Badge>
                        <span className="text-sm text-slate-600">{trigger.percentage}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${trigger.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Patient Notes</CardTitle>
              <p className="text-sm text-slate-600">Self-reported observations</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patient.recentNotes.map((note, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="text-xs text-slate-500 mb-1">{note.date}</div>
                    <p className="text-sm text-slate-700">{note.note}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
