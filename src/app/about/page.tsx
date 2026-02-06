import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container max-w-4xl mx-auto px-4">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <Card className="p-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">About This Project</h1>

          <div className="prose prose-slate max-w-none">
            <h2 className="text-2xl font-semibold mb-4">The Vision</h2>
            <p className="text-slate-700 mb-6">
              This is a research prototype for AI-powered vestibular symptom management.
              The goal is to help people with vestibular disorders identify patterns,
              test experiments, and understand what actually helps reduce symptoms.
            </p>

            <h2 className="text-2xl font-semibold mb-4">Built With</h2>
            <ul className="list-disc list-inside text-slate-700 mb-6 space-y-2">
              <li>Next.js 14 with TypeScript</li>
              <li>Tailwind CSS for styling</li>
              <li>shadcn/ui for beautiful components</li>
              <li>Anthropic Claude Sonnet 4.5 for AI coaching</li>
              <li>Recharts for data visualization</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4">Important Disclaimer</h2>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
              <p className="text-slate-800 font-medium">
                This is a research prototype and NOT intended for clinical use.
                Always consult with your healthcare provider for medical advice,
                diagnosis, or treatment.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
