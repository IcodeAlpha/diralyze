import { cn } from '@/lib/utils'
import { Compass } from 'lucide-react'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Compass className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold leading-none text-primary">
        DiraLyze
      </span>
    </div>
  )
}
