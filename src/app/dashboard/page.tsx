import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container max-w-4xl mx-auto px-4">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <Card className="p-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Dashboard</h1>
          <p className="text-slate-600 mb-8">
            Coming in Day 4! This will show:
          </p>
          <ul className="text-left max-w-md mx-auto space-y-2 text-slate-700">
            <li>📈 Symptom trend charts</li>
            <li>🔥 Streak counter</li>
            <li>🎯 Trigger insights</li>
            <li>📊 Data visualization</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
