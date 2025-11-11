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
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/page-header'
import { serviceRequests } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Client Insights Dashboard"
        description="Monitor and manage client interactions and support tickets."
      />
      <Card>
        <CardHeader>
          <CardTitle>Recent Support Tickets</CardTitle>
          <CardDescription>
            An overview of the most recent client support tickets.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {serviceRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">{request.id}</TableCell>
                  <TableCell>{request.category}</TableCell>
                  <TableCell>{request.submitted}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn({
                        'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800':
                          request.status === 'Resolved',
                        'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800':
                          request.status === 'In Progress',
                        'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800':
                          request.status === 'New',
                        'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800':
                          request.status === 'On Hold',
                      })}
                    >
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    {request.description}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
