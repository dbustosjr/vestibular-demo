'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { AlertCircle, Home, BarChart3 } from 'lucide-react'

interface CoachResponse {
  current_state: string
  hypothesis: string
  experiment: string
  safety_note: string
  timestamp: string
}

export default function CoachPage() {
  const router = useRouter()
  const [response, setResponse] = useState<CoachResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('lastCoachResponse')
    if (stored) {
      setResponse(JSON.parse(stored))
    } else {
      router.push('/checkin')
    }
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Generating your personalized insights...</p>
        </div>
      </div>
    )
  }

  if (!response) {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container max-w-3xl mx-auto px-4">
        {/* Success animation */}
        <div className="text-center mb-8 animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Check-In Complete!</h1>
          <p className="text-slate-600 mt-2">Here's your personalized wellness insight</p>
        </div>

        {/* AI Coach Response */}
        <Card className="shadow-lg animate-in slide-in-from-bottom duration-500">
          <CardContent className="space-y-6 pt-6">

            {/* Current State */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="text-2xl">📊</div>
                <h3 className="font-semibold text-lg text-slate-900">Current State</h3>
              </div>
              <p className="text-slate-700 leading-relaxed pl-10">
                {response.current_state}
              </p>
            </div>

            <Separator />

            {/* Hypothesis */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="text-2xl">💡</div>
                <h3 className="font-semibold text-lg text-slate-900">What I Notice</h3>
              </div>
              <p className="text-slate-700 leading-relaxed pl-10">
                {response.hypothesis}
              </p>
            </div>

            <Separator />

            {/* Experiment */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="text-2xl">🧪</div>
                <h3 className="font-semibold text-lg text-slate-900">Today's Experiment</h3>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 ml-10">
                <p className="text-slate-800 leading-relaxed">
                  {response.experiment}
                </p>
              </div>
            </div>

            {/* Safety Note */}
            <Alert className="bg-blue-50 border-blue-200">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-900">
                {response.safety_note}
              </AlertDescription>
            </Alert>

            {/* Disclaimer */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-600">
              <p className="font-medium mb-1">Important Reminder:</p>
              <p>
                This is a wellness suggestion, not medical advice. Always discuss any
                health changes with your healthcare provider before implementing them.
              </p>
            </div>

          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <Link href="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full" size="lg">
              <BarChart3 className="mr-2 h-5 w-5" />
              View Progress
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button className="w-full" size="lg">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
