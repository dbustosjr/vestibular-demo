'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Brain, LineChart, Users, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
            <span className="text-sm font-medium text-blue-700">
              Research Prototype - Not for Clinical Use
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            AI-Powered Vestibular
            <br />
            <span className="text-blue-600">Symptom Management</span>
          </h1>

          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Daily AI coaching that helps you identify patterns, test experiments,
            and understand what actually helps reduce your vestibular symptoms.
          </p>

          <div className="flex gap-4 justify-center">
            <Link href="/checkin">
              <Button size="lg" className="text-lg">
                Try Demo Check-In
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="text-lg">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">AI-Powered Insights</h3>
            <p className="text-slate-600 text-sm">
              Claude analyzes your symptoms and suggests personalized experiments
              to test what helps you.
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <LineChart className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Track Patterns</h3>
            <p className="text-slate-600 text-sm">
              Visualize your symptoms over time and discover which triggers
              affect you most.
            </p>
          </Card>

          <Link href="/clinician">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Clinical Dashboard</h3>
              <p className="text-slate-600 text-sm">
                Share your data with clinicians to enable better, data-driven
                treatment decisions.
              </p>
            </Card>
          </Link>
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-3xl mx-auto p-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <h2 className="text-3xl font-bold mb-4">Built by Someone Who Gets It</h2>
          <p className="text-blue-100 mb-6">
            This prototype was created by a founder with 6+ years of personal experience
            with vestibular disorders. Every feature solves a real problem I've faced.
          </p>
          <Link href="/checkin">
            <Button size="lg" variant="secondary">
              Start Your First Check-In
            </Button>
          </Link>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2026 Vestibular AI Research Lab • Demo Prototype</p>
          <p className="mt-2">This is a research prototype and not intended for clinical use.</p>
        </div>
      </footer>
    </div>
  )
}
