'use client'

import { useState } from 'react'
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
import { BellRing, Search } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export function TenderList() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')

  const filteredTenders = tenders.filter((tender) => {
    const matchesSearch =
      tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tender.entity.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = category === 'all' || tender.category === category
    const matchesStatus = status === 'all' || tender.status === status
    return matchesSearch && matchesCategory && matchesStatus
  })

  const handleCreateAlert = () => {
    toast({
      title: 'Alert Created!',
      description:
        'We will notify you when new tenders match your current search criteria.',
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by title or entity..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Goods">Goods</SelectItem>
            <SelectItem value="Works">Works</SelectItem>
            <SelectItem value="Services">Services</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Open">Open</SelectItem>
            <SelectItem value="Awarded">Awarded</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          className="w-full md:w-auto"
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
              <TableHead>Tender ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Entity</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Deadline</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTenders.map((tender) => (
              <TableRow key={tender.id}>
                <TableCell className="font-medium">{tender.id}</TableCell>
                <TableCell className="max-w-sm truncate">
                  {tender.title}
                </TableCell>
                <TableCell>{tender.entity}</TableCell>
                <TableCell>{tender.category}</TableCell>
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
  )
}
