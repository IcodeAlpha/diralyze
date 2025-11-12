import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { SummarizerForm } from './summarizer-form'

export default function PolicyAnalyzerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Policy & Legal Document Analyzer"
        description="Extract critical insights from complex government policy, legal notices, and legislation."
      />
      <Card>
        <CardHeader>
          <CardTitle>Analyze a Document</CardTitle>
          <CardDescription>
            Upload a document to receive an AI-powered breakdown. The analysis will extract a concise summary, key dates, compliance requirements, and potential risks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SummarizerForm />
        </CardContent>
      </Card>
    </div>
  )
}
