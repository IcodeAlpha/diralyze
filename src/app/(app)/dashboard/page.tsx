import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { tenders, tenderAwards } from '@/lib/mock-data'
import { SectorSpendingChart } from './sector-spending-chart'

export default function DashboardPage() {
  const openTenders = tenders.filter((t) => t.status === 'Open').slice(0, 5)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Intelligence Dashboard"
        description="Your command center for tracking public and private sector opportunities."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>New Tender Opportunities</CardTitle>
            <Button asChild size="sm" variant="outline">
              <Link href="/tenders">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Deadline</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {openTenders.map((tender) => (
                  <TableRow key={tender.id}>
                    <TableCell className="max-w-xs truncate font-medium">
                      {tender.title}
                    </TableCell>
                    <TableCell>{tender.entity}</TableCell>
                    <TableCell>{tender.deadline}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Tender Awards</CardTitle>
            <CardDescription>
              Analysis of recently awarded government and corporate contracts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tenderAwards.slice(0, 3).map((award) => (
                <div
                  key={award.tenderId}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium">{award.awardedTo}</p>
                    <p className="text-sm text-muted-foreground">
                      Tender: {award.tenderId}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{award.value}</p>
                    <p className="text-sm text-muted-foreground">
                      {award.awardDate}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Sector Spending Analysis</CardTitle>
          <CardDescription>
            Visualizing aggregate contract values across key market sectors.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SectorSpendingChart />
        </CardContent>
      </Card>
    </div>
  )
}
