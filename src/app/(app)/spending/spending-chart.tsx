'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { spendingData, chartConfig } from '@/lib/mock-data'

export function SpendingChart() {
  return (
    <ChartContainer
      config={chartConfig as ChartConfig}
      className="min-h-[200px] w-full"
    >
      <BarChart accessibilityLayer data={spendingData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="budget" radius={8} />
      </BarChart>
    </ChartContainer>
  )
}
