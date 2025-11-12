import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { TenderList } from './tender-list'

export default function TenderSearchPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tender Search & Discovery"
        description="Find relevant government and public sector tenders."
      />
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
