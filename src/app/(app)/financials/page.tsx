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
import { PageHeader } from '@/components/page-header'
import { tenders, tenderAwards } from '@/lib/mock-data'
import {
  ArrowDown,
  ArrowUp,
  CircleDollarSign,
  FileText,
  Scale,
} from 'lucide-react'
import Link from 'next/link'

export default function FinancialsPage() {
  const kshFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'KES',
    notation: 'compact',
    compactDisplay: 'short',
  })

  const totalAwardedValue = tenderAwards.reduce(
    (sum, award) => sum + award.valueKsh,
    0
  )
  const averageAwardValue = totalAwardedValue / tenderAwards.length

  const highestValueTenders = [...tenders]
    .filter((t) => t.status === 'Open' && t.value)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
    .slice(0, 5)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Analysis"
        description="Deep dive into the financial landscape of public and private tenders."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Awarded Value
            </CardTitle>
            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kshFormatter.format(totalAwardedValue * 1000000)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all tracked awarded tenders
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Average Award Value
            </CardTitle>
            <Scale className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kshFormatter.format(averageAwardValue * 1000000)}
            </div>
            <p className="text-xs text-muted-foreground">
              Average value of a single tender award
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Open Opportunities Value
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kshFormatter.format(
                tenders
                  .filter((t) => t.status === 'Open' && t.value)
                  .reduce((sum, t) => sum + (t.value ?? 0), 0)
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Total value of all open tenders
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Tender Awards (Financials)</CardTitle>
            <CardDescription>
              Financial breakdown of recently awarded contracts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Awarded To</TableHead>
                  <TableHead>Sector</TableHead>
                  <TableHead className="text-right">Value (KES)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenderAwards.slice(0, 5).map((award) => (
                  <TableRow key={award.tenderId}>
                    <TableCell className="font-medium">
                      {award.awardedTo}
                    </TableCell>
                    <TableCell>{award.sector}</TableCell>
                    <TableCell className="text-right font-semibold">
                      {award.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Highest Value Open Tenders</CardTitle>
            <CardDescription>
              The most lucrative tender opportunities currently available.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tender Title</TableHead>
                  <TableHead className="text-right">Value (KES)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {highestValueTenders.map((tender) => (
                  <TableRow key={tender.id}>
                    <TableCell className="font-medium max-w-xs truncate">
                      <Link
                        href={`/tenders/${tender.id}`}
                        className="hover:underline"
                      >
                        {tender.title}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right font-semibold">
                      {kshFormatter.format(tender.value ?? 0)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
