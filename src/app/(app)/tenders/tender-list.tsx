'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { tenders, type Tender } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  BellRing,
  Search,
  CheckCircle,
  Clock,
  CircleHelp,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const paymentSpeedIcons = {
  Fast: <CheckCircle className="text-green-500" />,
  Average: <Clock className="text-yellow-500" />,
  Slow: <Clock className="text-red-500" />,
}

const paymentSpeedTooltip = {
  Fast: 'Historically pays on time',
  Average: 'Historically pays with some delays',
  Slow: 'Historically has significant payment delays',
}

export function TenderList() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [source, setSource] = useState('all')

  const filteredTenders = tenders.filter((tender) => {
    const matchesSearch =
      tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tender.entity.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = category === 'all' || tender.category === category
    const matchesStatus = status === 'all' || tender.status === status
    const matchesSource = source === 'all' || tender.source === source
    return matchesSearch && matchesCategory && matchesStatus && matchesSource
  })

  const handleCreateAlert = () => {
    toast({
      title: 'Alert Created!',
      description:
        'We will notify you when new tenders match your current search criteria.',
    })
  }

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div className="relative col-span-1 lg:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title or entity..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={source} onValueChange={setSource}>
            <SelectTrigger>
              <SelectValue placeholder="All Sources" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="Public">Public Sector</SelectItem>
              <SelectItem value="Private">Private Sector</SelectItem>
              <SelectItem value="NGO">NGO</SelectItem>
            </SelectContent>
          </Select>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Goods">Goods</SelectItem>
              <SelectItem value="Works">Works</SelectItem>
              <SelectItem value="Services">Services</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleCreateAlert}
            disabled={!searchTerm && category === 'all' && status === 'all'}
          >
            <BellRing className="mr-2 h-4 w-4" />
            Create Alert
          </Button>
        </div>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tender</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    Payment Intel
                    <Tooltip>
                      <TooltipTrigger>
                        <CircleHelp className="h-3.5 w-3.5 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>AI-powered analysis of historical payment data.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTenders.map((tender) => (
                <TableRow key={tender.id}>
                  <TableCell className="font-medium max-w-xs truncate">
                    <Link
                      href={`/tenders/${tender.id}`}
                      className="hover:underline"
                    >
                      {tender.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/entities/${encodeURIComponent(tender.entity)}`}
                      className="hover:underline"
                    >
                      {tender.entity}
                    </Link>
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell>{tender.deadline}</TableCell>
                  <TableCell className="text-center">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="flex justify-center">
                          {
                            paymentSpeedIcons[
                              tender.paymentSpeed as keyof typeof paymentSpeedIcons
                            ]
                          }
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          {
                            paymentSpeedTooltip[
                              tender.paymentSpeed as keyof typeof paymentSpeedTooltip
                            ]
                          }
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
              {filteredTenders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No tenders found matching your criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </TooltipProvider>
  )
}
