
'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { TenderList } from './tender-list'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Info, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { seedDatabase } from '@/lib/seed-db'
import { useToast } from '@/hooks/use-toast'

export default function TenderSearchPage() {
  const { toast } = useToast()

  const handleSeed = async () => {
    try {
      await seedDatabase()
      toast({
        title: 'Database Seeded',
        description: 'Your Firestore database has been populated with mock data.',
      })
    } catch (error) {
      console.error(error)
      toast({
        title: 'Error',
        description: 'Failed to seed database. Check the console for details.',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tender Search & Discovery"
        description="Find relevant government, private sector, and NGO tender opportunities."
      />
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Intelligence Platform Disclaimer</AlertTitle>
        <AlertDescription>
          DiraLyze is an intelligence platform to help you discover and analyze
          opportunities. The official application process is conducted through
          the portals of the tendering entity.
        </AlertDescription>
      </Alert>
       <Card className="bg-secondary/30 border-dashed border-primary/30">
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>First-time Setup</CardTitle>
            <CardDescription>
              Click the button to populate your live database with sample tender data.
            </CardDescription>
          </div>
          <Button onClick={handleSeed}>
            <Database className="mr-2" />
            Seed Database
          </Button>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Live Tender Opportunities</CardTitle>
          <CardDescription>
            Use the filters and AI matching to find the best opportunities for your business.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TenderList />
        </CardContent>
      </Card>
    </div>
  )
}
