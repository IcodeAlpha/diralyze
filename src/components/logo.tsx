import { cn } from '@/lib/utils'
import { Newspaper } from 'lucide-react'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Newspaper className="h-8 w-8 text-accent" />
      <div className="flex flex-col">
        <span className="font-headline text-xl font-bold leading-none text-primary">
          Sema
        </span>
        <span className="font-headline text-xl font-bold leading-none text-accent">
          Sasa
        </span>
      </div>
    </div>
  )
}
