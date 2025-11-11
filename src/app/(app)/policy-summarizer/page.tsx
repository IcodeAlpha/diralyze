import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { SummarizerForm } from './summarizer-form'

export default function PolicySummarizerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Document Analyzer"
        description="Generates concise summaries of complex business documents."
      />
      <Card>
        <CardHeader>
          <CardTitle>Analyze a Document</CardTitle>
          <CardDescription>
            Upload a business plan, market report, or legal agreement to get an
            AI-generated summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SummarizerForm />
        </CardContent>
      </Card>
    </div>
  )
}
