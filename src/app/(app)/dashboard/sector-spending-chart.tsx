'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart'
import { spendingData, chartConfig } from '@/lib/mock-data'

export function SectorSpendingChart() {
  const kshFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'KES',
    notation: 'compact',
    compactDisplay: 'short',
  })

  return (
    <ChartContainer config={chartConfig as ChartConfig} className="h-[350px] w-full">
      <BarChart
        accessibilityLayer
        data={spendingData}
        margin={{
          top: 20,
          right: 20,
          bottom: 20,
          left: 20,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(value) => kshFormatter.format(value * 1000000).replace('KES', '')}
          tickLine={false}
          axisLine={false}
          width={80}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent formatter={(value) => kshFormatter.format(Number(value) * 1000000)} />}
        />
        <Bar dataKey="budget" fill="var(--color-primary)" radius={8} />
      </BarChart>
    </ChartContainer>
  )
}
