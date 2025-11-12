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
  return (
    <ChartContainer config={chartConfig as ChartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={spendingData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(value) => `KES ${value / 1000}B`}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="budget" fill="var(--color-primary)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
