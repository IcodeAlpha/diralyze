import { cn } from '@/lib/utils'
import { ShieldCheck } from 'lucide-react'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <ShieldCheck className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold leading-none text-primary">
        CivisAI
      </span>
    </div>
  )
}
