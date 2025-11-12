'use client'

import { useState, useMemo } from 'react'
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
import { type Tender } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  BellRing,
  Search,
  CheckCircle,
  Clock,
  CircleHelp,
  Sparkles,
  Loader2,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
} from '@/firebase'
import { collection, query, where, CollectionReference } from 'firebase/firestore'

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
  const [businessDescription, setBusinessDescription] = useState('')
  const [isMatching, setIsMatching] = useState(false)
  const [matchedTenderIds, setMatchedTenderIds] = useState<string[]>([])
  
  const firestore = useFirestore()

  const tendersQuery = useMemoFirebase(() => {
    if (!firestore) return null
    return collection(firestore, 'tenders') as CollectionReference<Tender>
  }, [firestore])

  const { data: tenders, loading: tendersLoading } = useCollection<Tender>(tendersQuery)

  const filteredTenders = useMemo(() => {
    if (!tenders) return []
    let tendersToFilter = tenders
    if (matchedTenderIds.length > 0) {
      tendersToFilter = tenders.filter((t) => matchedTenderIds.includes(t.id))
    }

    return tendersToFilter.filter((tender) => {
      const matchesCategory =
        category === 'all' || tender.category === category
      const matchesStatus = status === 'all' || tender.status === status
      const matchesSource = source === 'all' || tender.source === source
      const matchesSearch =
        searchTerm.trim() === '' ||
        tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tender.entity.toLowerCase().includes(searchTerm.toLowerCase())

      return matchesCategory && matchesStatus && matchesSource && matchesSearch
    })
  }, [tenders, searchTerm, category, status, source, matchedTenderIds])

  const handleCreateAlert = () => {
    toast({
      title: 'Alert Created!',
      description:
        'We will notify you when new tenders match your current search criteria.',
    })
  }

  const handleMatchTenders = () => {
    if (!businessDescription || !tenders) {
      setMatchedTenderIds([])
      return
    }
    setIsMatching(true)
    // Simulate AI matching
    setTimeout(() => {
      // In a real app, this would be an API call to a Genkit flow
      const keywords = ['services', 'cybersecurity', 'cloud', 'consultancy']
      const matchedIds = tenders
        .filter(
          (t) =>
            t.status === 'Open' &&
            keywords.some((k) => t.description.toLowerCase().includes(k))
        )
        .map((t) => t.id)
      setMatchedTenderIds(matchedIds)
      setIsMatching(false)
      toast({
        title: 'AI Match Complete',
        description: `Found ${matchedIds.length} high-potential tenders based on your business profile.`,
      })
    }, 1500)
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <Card className="bg-secondary/30 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="h-6 w-6" />
              AI-Powered Opportunity Matching
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Describe your business, services, or a past project to find the most relevant tenders. e.g., 'We are a cybersecurity firm specializing in penetration testing and cloud security for financial institutions...'"
              className="bg-background"
              rows={3}
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
            />
            <Button onClick={handleMatchTenders} disabled={isMatching}>
              {isMatching ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {isMatching ? 'Analyzing...' : 'Find Matched Tenders'}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            <div className="relative col-span-1 lg:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Filter results by title or entity..."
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
              disabled={!searchTerm && category === 'all' && status === 'all' && source === 'all'}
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
                {tendersLoading && (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                    </TableCell>
                  </TableRow>
                )}
                {!tendersLoading && filteredTenders.map((tender) => (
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
                {!tendersLoading && filteredTenders.length === 0 && (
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
      </div>
    </TooltipProvider>
  )
}
