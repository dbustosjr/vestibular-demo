import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel?: string
  actionHref?: string
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <Card className="p-12 text-center animate-in fade-in slide-in-from-bottom duration-500">
      <div className="max-w-md mx-auto">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-100 rounded-full mb-6">
          <Icon className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-3">{title}</h2>
        <p className="text-slate-600 mb-6">{description}</p>
        {actionLabel && actionHref && (
          <Link href={actionHref}>
            <Button size="lg">{actionLabel}</Button>
          </Link>
        )}
      </div>
    </Card>
  )
}
