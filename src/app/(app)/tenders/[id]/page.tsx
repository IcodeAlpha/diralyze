import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tenders } from '@/lib/mock-data'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/page-header'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import {
  CalendarDays,
  FileText,
  Building,
  Tag,
  Scale,
  Clock,
  CheckCircle,
} from 'lucide-react'

export default function TenderDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const tender = tenders.find((t) => t.id === params.id)

  if (!tender) {
    notFound()
  }

  const kshFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title={tender.title}
        description={`Tender ID: ${tender.id}`}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tender Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{tender.description}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tender Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Building className="h-4 w-4" /> Entity
                </span>
                <Link
                  href={`/entities/${encodeURIComponent(tender.entity)}`}
                  className="font-medium text-primary hover:underline"
                >
                  {tender.entity}
                </Link>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Tag className="h-4 w-4" /> Category
                </span>
                <span className="font-medium">{tender.category}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <FileText className="h-4 w-4" /> Source
                </span>
                <Badge
                  variant={
                    tender.source === 'Public'
                      ? 'secondary'
                      : tender.source === 'Private'
                      ? 'outline'
                      : 'default'
                  }
                  className="border-primary/30"
                >
                  {tender.source}
                </Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" /> Deadline
                </span>
                <span className="font-medium">{tender.deadline}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Scale className="h-4 w-4" /> Value
                </span>
                <span className="font-medium">
                  {tender.value ? kshFormatter.format(tender.value) : 'N/A'}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Clock className="h-4 w-4" /> Status
                </span>
                <Badge
                  variant="outline"
                  className={cn({
                    'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800':
                      tender.status === 'Open',
                    'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800':
                      tender.status === 'Awarded',
                    'bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/40 dark:text-gray-300 dark:border-gray-800':
                      tender.status === 'Closed',
                  })}
                >
                  {tender.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
