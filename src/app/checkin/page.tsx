'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const TRIGGERS = [
  { id: 'headaches', label: 'Headaches', icon: '🤕' },
  { id: 'diet', label: 'Diet/Food', icon: '🍽️' },
  { id: 'lack_activity', label: 'Lack of Activity', icon: '🛋️' },
  { id: 'sleep', label: 'Sleep Issues', icon: '😴' },
  { id: 'sick', label: 'Feeling Sick', icon: '🤒' },
  { id: 'allergies', label: 'Allergies', icon: '🤧' },
  { id: 'weather', label: 'Weather Changes', icon: '🌦️' },
  { id: 'motion', label: 'Motion/Movement', icon: '🌀' },
  { id: 'anxiety', label: 'Anxiety', icon: '😰' },
  { id: 'stress', label: 'Stress', icon: '😫' },
  { id: 'driving', label: 'Driving/Riding', icon: '🚗' },
  { id: 'other', label: 'Other', icon: '➕' },
]

export default function CheckInPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  // Symptoms
  const [dizziness, setDizziness] = useState(5)
  const [visualSensitivity, setVisualSensitivity] = useState(5)
  const [anxiety, setAnxiety] = useState(5)

  // Triggers
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([])

  // Context (optional)
  const [sleepHours, setSleepHours] = useState('')
  const [screenMinutes, setScreenMinutes] = useState('')
  const [notes, setNotes] = useState('')

  function toggleTrigger(triggerId: string) {
    setSelectedTriggers(prev =>
      prev.includes(triggerId)
        ? prev.filter(id => id !== triggerId)
        : [...prev, triggerId]
    )
  }

  async function handleSubmit() {
    setLoading(true)

    const checkinData = {
      timestamp: new Date().toISOString(),
      dizziness,
      visualSensitivity,
      anxiety,
      triggers: selectedTriggers,
      sleepHours: sleepHours ? parseFloat(sleepHours) : null,
      screenMinutes: screenMinutes ? parseInt(screenMinutes) : null,
      notes: notes || null,
    }

    // Save to localStorage
    const existingData = localStorage.getItem('checkins')
    const checkins = existingData ? JSON.parse(existingData) : []
    const newCheckin = { id: Date.now(), ...checkinData }
    checkins.push(newCheckin)
    localStorage.setItem('checkins', JSON.stringify(checkins))

    // Generate AI response (will implement in Day 3)
    try {
      const response = await fetch('/api/coach/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checkinData),
      })

      if (!response.ok) throw new Error('Failed to generate response')

      const aiResponse = await response.json()

      // Save AI response
      localStorage.setItem('lastCoachResponse', JSON.stringify({
        checkinId: newCheckin.id,
        ...aiResponse,
        timestamp: new Date().toISOString()
      }))

      // Navigate to coach response
      router.push('/coach')

    } catch (error) {
      console.error('Error:', error)
      alert('AI coach not yet implemented (Day 3). Check-in saved to localStorage!')
      setLoading(false)
      router.push('/')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-4 md:py-8">
      <div className="container max-w-2xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">
              Step {step} of 3
            </span>
            <span className="text-sm text-slate-500">
              {step === 1 && 'How are you feeling?'}
              {step === 2 && 'What triggered symptoms?'}
              {step === 3 && 'Additional context (optional)'}
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <Card className="shadow-lg overflow-hidden">
          <CardHeader>
            <CardTitle className="text-2xl">Daily Check-In</CardTitle>
            <p className="text-sm text-slate-600">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </CardHeader>

          <CardContent className="space-y-8 px-4 sm:px-6">
            {/* Step 1: Symptoms */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <h3 className="font-semibold text-lg">How are you feeling today?</h3>

                {/* Dizziness */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">Dizziness</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-blue-600 w-12 text-center">
                        {dizziness}
                      </span>
                      <span className="text-sm text-slate-500">/10</span>
                    </div>
                  </div>
                  <Slider
                    value={[dizziness]}
                    onValueChange={(val) => setDizziness(val[0])}
                    max={10}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>None</span>
                    <span>Severe</span>
                  </div>
                </div>

                {/* Visual Sensitivity */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">Visual Sensitivity</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-purple-600 w-12 text-center">
                        {visualSensitivity}
                      </span>
                      <span className="text-sm text-slate-500">/10</span>
                    </div>
                  </div>
                  <Slider
                    value={[visualSensitivity]}
                    onValueChange={(val) => setVisualSensitivity(val[0])}
                    max={10}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>None</span>
                    <span>Severe</span>
                  </div>
                </div>

                {/* Anxiety */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">Anxiety</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-amber-600 w-12 text-center">
                        {anxiety}
                      </span>
                      <span className="text-sm text-slate-500">/10</span>
                    </div>
                  </div>
                  <Slider
                    value={[anxiety]}
                    onValueChange={(val) => setAnxiety(val[0])}
                    max={10}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>None</span>
                    <span>Severe</span>
                  </div>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  className="w-full"
                  size="lg"
                >
                  Continue
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}

            {/* Step 2: Triggers */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <h3 className="font-semibold text-lg">What triggered your symptoms today?</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TRIGGERS.map((trigger) => (
                    <div
                      key={trigger.id}
                      className={`
                        flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 rounded-lg border-2 cursor-pointer
                        transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                        ${selectedTriggers.includes(trigger.id)
                          ? 'border-blue-500 bg-blue-50 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                        }
                      `}
                      onClick={() => toggleTrigger(trigger.id)}
                    >
                      <Checkbox
                        checked={selectedTriggers.includes(trigger.id)}
                        onCheckedChange={() => toggleTrigger(trigger.id)}
                      />
                      <span className="text-xl sm:text-2xl">{trigger.icon}</span>
                      <span className="text-xs sm:text-sm font-medium flex-1">{trigger.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    className="w-full"
                    size="lg"
                  >
                    Continue
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Context */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <h3 className="font-semibold text-lg">Additional Context (Optional)</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sleep">Sleep Hours</Label>
                    <Input
                      id="sleep"
                      type="number"
                      step="0.5"
                      min="0"
                      max="24"
                      placeholder="7.5"
                      value={sleepHours}
                      onChange={(e) => setSleepHours(e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="screens">Screen Time (min)</Label>
                    <Input
                      id="screens"
                      type="number"
                      min="0"
                      placeholder="360"
                      value={screenMinutes}
                      onChange={(e) => setScreenMinutes(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Anything else you want to track about today..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="w-full"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Complete Check-In'}
                    {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
