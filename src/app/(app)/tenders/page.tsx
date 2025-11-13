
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
import { Info } from 'lucide-react'

export default function TenderSearchPage() {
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
