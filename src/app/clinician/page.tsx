'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, TrendingDown, TrendingUp, ChevronRight, Users, Activity, AlertCircle } from 'lucide-react'

// Mock patient data
const mockPatients = [
  {
    id: 1,
    name: 'Sarah Johnson',
    age: 34,
    lastCheckIn: '2 hours ago',
    streak: 12,
    avgDizziness: 6.2,
    avgAnxiety: 4.8,
    trend: 'improving',
    riskLevel: 'low',
    totalCheckIns: 28,
  },
  {
    id: 2,
    name: 'Michael Chen',
    age: 42,
    lastCheckIn: '1 day ago',
    streak: 5,
    avgDizziness: 7.5,
    avgAnxiety: 8.1,
    trend: 'stable',
    riskLevel: 'moderate',
    totalCheckIns: 15,
  },
  {
    id: 3,
    name: 'Emma Williams',
    age: 28,
    lastCheckIn: '5 hours ago',
    streak: 23,
    avgDizziness: 4.3,
    avgAnxiety: 3.2,
    trend: 'improving',
    riskLevel: 'low',
    totalCheckIns: 45,
  },
  {
    id: 4,
    name: 'David Rodriguez',
    age: 51,
    lastCheckIn: '3 days ago',
    streak: 0,
    avgDizziness: 8.9,
    avgAnxiety: 9.2,
    trend: 'worsening',
    riskLevel: 'high',
    totalCheckIns: 8,
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    age: 39,
    lastCheckIn: '12 hours ago',
    streak: 8,
    avgDizziness: 5.5,
    avgAnxiety: 6.0,
    trend: 'stable',
    riskLevel: 'moderate',
    totalCheckIns: 22,
  },
]

export default function ClinicianDashboard() {
  const totalPatients = mockPatients.length
  const activePatients = mockPatients.filter(p => p.streak > 0).length
  const highRiskPatients = mockPatients.filter(p => p.riskLevel === 'high').length

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Clinician Dashboard</h1>
              <p className="text-slate-600 mt-2">Monitor patient progress and symptom patterns</p>
            </div>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              Demo Mode
            </Badge>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Users className="h-4 w-4" />
                Total Patients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-slate-900">{totalPatients}</div>
              <p className="text-sm text-slate-500 mt-1">Under your care</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Active This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-600">{activePatients}</div>
              <p className="text-sm text-slate-500 mt-1">Currently logging symptoms</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Needs Attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-red-600">{highRiskPatients}</div>
              <p className="text-sm text-slate-500 mt-1">High risk or worsening</p>
            </CardContent>
          </Card>
        </div>

        {/* Patient List */}
        <Card>
          <CardHeader>
            <CardTitle>Patient List</CardTitle>
            <p className="text-sm text-slate-600">Click on a patient to view detailed analytics</p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-200">
              {mockPatients.map((patient) => (
                <Link
                  key={patient.id}
                  href={`/clinician/patients/${patient.id}`}
                  className="block hover:bg-slate-50 transition-colors"
                >
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-6 flex-1">
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </div>

                      {/* Patient Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-slate-900">{patient.name}</h3>
                          <Badge
                            variant={
                              patient.riskLevel === 'high' ? 'destructive' :
                              patient.riskLevel === 'moderate' ? 'secondary' :
                              'outline'
                            }
                            className="text-xs"
                          >
                            {patient.riskLevel === 'high' && '⚠️ High Risk'}
                            {patient.riskLevel === 'moderate' && '⚡ Moderate'}
                            {patient.riskLevel === 'low' && '✓ Low Risk'}
                          </Badge>
                          {patient.trend === 'improving' && (
                            <div className="flex items-center gap-1 text-green-600 text-xs">
                              <TrendingDown className="h-3 w-3" />
                              <span>Improving</span>
                            </div>
                          )}
                          {patient.trend === 'worsening' && (
                            <div className="flex items-center gap-1 text-red-600 text-xs">
                              <TrendingUp className="h-3 w-3" />
                              <span>Worsening</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span>Age {patient.age}</span>
                          <span>•</span>
                          <span>{patient.totalCheckIns} check-ins</span>
                          <span>•</span>
                          <span>Last: {patient.lastCheckIn}</span>
                          {patient.streak > 0 && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                🔥 {patient.streak} day streak
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="hidden lg:flex items-center gap-8">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {patient.avgDizziness}
                          </div>
                          <div className="text-xs text-slate-500">Avg Dizziness</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-amber-600">
                            {patient.avgAnxiety}
                          </div>
                          <div className="text-xs text-slate-500">Avg Anxiety</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="h-5 w-5 text-slate-400" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Demo Notice */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="text-3xl">💼</div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Demo Prototype - Investor Preview</h3>
                <p className="text-sm text-blue-800 mb-3">
                  This clinician dashboard demonstrates the B2B potential of the platform. In production, clinicians would:
                </p>
                <ul className="text-sm text-blue-800 space-y-1 ml-4">
                  <li>• Monitor multiple patients in real-time</li>
                  <li>• Receive alerts for worsening symptoms</li>
                  <li>• Export detailed reports for clinical documentation</li>
                  <li>• Use AI insights to inform treatment decisions</li>
                  <li>• Track patient engagement and adherence</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
