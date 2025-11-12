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
        description="Find relevant government, private sector, and NGO tenders."
      />
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Intelligence Platform</AlertTitle>
        <AlertDescription>
          Sema Sasa helps you discover and analyze opportunities. The actual
          tender application process is done through the official portals of the
          tendering entity.
        </AlertDescription>
      </Alert>
      <Card>
        <CardHeader>
          <CardTitle>Live Tenders</CardTitle>
          <CardDescription>
            Use the filters below to find opportunities in your sector.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TenderList />
        </CardContent>
      </Card>
    </div>
  )
}
