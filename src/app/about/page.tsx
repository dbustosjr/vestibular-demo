'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, CheckCircle2, Brain, LineChart, Users, Shield, Sparkles } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container max-w-5xl mx-auto px-4 py-16">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-8 animate-in fade-in slide-in-from-left duration-300">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        {/* Hero Section */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <Badge variant="secondary" className="mb-4">
            Research Prototype v1.0
          </Badge>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            About Vestibular AI
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            AI-powered symptom management for people living with vestibular disorders.
            Built by someone who understands the daily challenges firsthand.
          </p>
        </div>

        {/* The Problem */}
        <Card className="p-8 mb-8 animate-in fade-in slide-in-from-bottom duration-500 delay-100">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">The Problem</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-700 leading-relaxed mb-4">
                  Vestibular disorders affect millions of people worldwide, causing dizziness, balance issues,
                  and visual sensitivity. Yet patients struggle to:
                </p>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span>Identify which triggers actually worsen their symptoms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span>Communicate symptom patterns effectively to clinicians</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span>Test and track what actually helps reduce symptoms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span>Stay motivated during the long recovery process</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* The Solution */}
        <Card className="p-8 mb-8 animate-in fade-in slide-in-from-bottom duration-500 delay-200">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Our Solution</h2>
              <p className="text-slate-700 leading-relaxed mb-6">
                Vestibular AI combines daily symptom tracking with AI-powered insights to help you
                understand your condition and work collaboratively with your healthcare provider.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">AI-Powered Coaching</h3>
                    <p className="text-sm text-slate-600">
                      Claude analyzes your symptoms and suggests personalized wellness experiments
                      to discuss with your provider.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <LineChart className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Pattern Recognition</h3>
                    <p className="text-sm text-slate-600">
                      Visualize your symptoms over time and discover which triggers affect you most.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Clinical Integration</h3>
                    <p className="text-sm text-slate-600">
                      Share comprehensive reports with your clinician for better, data-driven care.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Safety First</h3>
                    <p className="text-sm text-slate-600">
                      AI provides wellness suggestions only - never diagnoses or prescribes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Separator className="my-12" />

        {/* Tech Stack */}
        <div className="mb-12 animate-in fade-in slide-in-from-bottom duration-500 delay-300">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Built With</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Next.js 14', desc: 'React Framework' },
              { name: 'TypeScript', desc: 'Type Safety' },
              { name: 'Tailwind CSS', desc: 'Styling' },
              { name: 'shadcn/ui', desc: 'Components' },
              { name: 'Claude 4.5', desc: 'AI Engine' },
              { name: 'Recharts', desc: 'Data Viz' },
              { name: 'Vercel', desc: 'Deployment' },
              { name: 'localStorage', desc: 'Data Storage' },
            ].map((tech, index) => (
              <Card
                key={index}
                className="p-4 text-center hover:shadow-md transition-all hover:scale-105 duration-200"
              >
                <div className="font-semibold text-slate-900 mb-1">{tech.name}</div>
                <div className="text-xs text-slate-500">{tech.desc}</div>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        {/* Founder Story */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 animate-in fade-in slide-in-from-bottom duration-500 delay-400">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Built by Someone Who Gets It</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            This prototype was created by a founder with <strong>6+ years of personal experience</strong> living
            with vestibular disorders. Every feature solves a real problem encountered during recovery.
          </p>
          <p className="text-slate-700 leading-relaxed">
            The vision is to combine AI technology with clinical expertise to help millions of people
            manage their vestibular symptoms more effectively and regain quality of life.
          </p>
        </Card>

        {/* Important Disclaimer */}
        <Card className="p-8 bg-amber-50 border-amber-200 animate-in fade-in slide-in-from-bottom duration-500 delay-500">
          <h2 className="text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Important Medical Disclaimer
          </h2>
          <div className="space-y-3 text-amber-900">
            <p className="font-medium">
              This is a research prototype and is NOT intended for clinical use.
            </p>
            <ul className="space-y-2 text-sm ml-4">
              <li>• This tool does NOT diagnose medical conditions</li>
              <li>• This tool does NOT prescribe medications or treatments</li>
              <li>• This tool does NOT replace professional medical advice</li>
              <li>• Always consult with your healthcare provider for medical decisions</li>
              <li>• Seek immediate medical attention for severe or worsening symptoms</li>
            </ul>
            <p className="text-sm pt-3 border-t border-amber-200">
              The AI provides wellness suggestions for discussion with your healthcare provider only.
              All treatment decisions should be made with qualified medical professionals.
            </p>
          </div>
        </Card>

        {/* CTA */}
        <div className="mt-12 text-center animate-in fade-in slide-in-from-bottom duration-500 delay-600">
          <Link href="/checkin">
            <Button size="lg" className="text-lg px-8">
              Try the Demo
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

// Import the AlertCircle component that was missing
import { AlertCircle } from 'lucide-react'
