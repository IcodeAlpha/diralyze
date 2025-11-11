import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-8 w-auto text-primary', className)}
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="InsightAI Logo"
    >
      <g clipPath="url(#clip0_105_2)">
        <text
          x="10"
          y="30"
          fontFamily="'Inter', sans-serif"
          fontSize="30"
          fontWeight="bold"
          fill="currentColor"
        >
          Insight
        </text>
        <text
          x="120"
          y="30"
          fontFamily="'Inter', sans-serif"
          fontSize="30"
          fontWeight="bold"
          fill="hsl(var(--accent))"
        >
          AI
        </text>
      </g>
      <defs>
        <clipPath id="clip0_105_2">
          <rect width="200" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}
