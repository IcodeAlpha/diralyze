import { notFound } from 'next/navigation'
import Link from 'next/link'
import { entities, tenders } from '@/lib/mock-data'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/page-header'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Briefcase,
  Building,
  CalendarCheck,
  CircleDollarSign,
  FileText,
  Percent,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function EntityDetailPage({
  params,
}: {
  params: { name: string }
}) {
  const entityName = decodeURIComponent(params.name)
  const entity = entities.find((e) => e.name === entityName)

  if (!entity) {
    notFound()
  }

  const entityTenders = tenders.filter((t) => t.entityId === entity.id)
  const onTimePaymentPercentage =
    (entity.onTimePayments / entity.totalContracts) * 100

  const kshFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'KES',
    notation: 'compact',
    compactDisplay: 'short',
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title={entity.name}
        description={`Entity Intelligence Report`}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Contract Value
            </CardTitle>
            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kshFormatter.format(entity.contractsValue)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across {entity.totalContracts} contracts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              On-Time Payments
            </CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {onTimePaymentPercentage.toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {entity.onTimePayments} of {entity.totalContracts} paid on time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Payment Time
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{entity.avgPaymentDays} days</div>
            <p className="text-xs text-muted-foreground">
              Average time to settle invoices
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entity Type</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{entity.type}</div>
            <p className="text-xs text-muted-foreground">
              Sector: {entity.sector}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Associated Tenders</CardTitle>
          <CardDescription>
            Tenders, past and present, associated with {entity.name}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead className="w-[150px]">Payment Progress</TableHead>
                <TableHead>Deadline</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entityTenders.map((tender) => (
                <TableRow key={tender.id}>
                  <TableCell className="font-medium max-w-sm truncate">
                    <Link
                      href={`/tenders/${tender.id}`}
                      className="hover:underline"
                    >
                      {tender.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn({
                        'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800':
                          tender.status === 'Open',
                        'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800':
                          tender.status === 'Awarded',
                        'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800':
                          tender.status === 'In Progress',
                        'bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/40 dark:text-gray-300 dark:border-gray-800':
                          tender.status === 'Closed',
                      })}
                    >
                      {tender.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {tender.value ? kshFormatter.format(tender.value) : 'N/A'}
                  </TableCell>
                  <TableCell>
                    {tender.paymentProgress !== undefined ? (
                      <div className="flex items-center gap-2">
                        <Progress value={tender.paymentProgress} className="h-2" />
                        <span className="text-xs text-muted-foreground w-10 text-right">{tender.paymentProgress}%</span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">N/A</span>
                    )}
                  </TableCell>
                  <TableCell>{tender.deadline}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
