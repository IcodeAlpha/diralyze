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
        title="Public Spending"
        description="Interactive visualizations of public spending data."
      />
      <Card>
        <CardHeader>
          <CardTitle>Budget Allocation by Department</CardTitle>
          <CardDescription>
            The following chart shows the budget distribution for the current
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
