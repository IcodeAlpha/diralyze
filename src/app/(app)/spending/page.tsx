import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { SpendingChart } from './spending-chart'

export default function SpendingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Market Analysis"
        description="Interactive visualizations of market trends and investments."
      />
      <Card>
        <CardHeader>
          <CardTitle>Investment by Market Sector</CardTitle>
          <CardDescription>
            The following chart shows investment distribution for the current
            fiscal year.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SpendingChart />
        </CardContent>
      </Card>
    </div>
  )
}
