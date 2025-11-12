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
        description="Upload and analyze complex government policy, legal notices, or legislative documents."
      />
      <Card>
        <CardHeader>
          <CardTitle>Analyze a Document</CardTitle>
          <CardDescription>
            Get a concise, AI-generated summary of any policy or legal text to
            quickly understand its key implications.
          </-cardDescription>
        </CardHeader>
        <CardContent>
          <SummarizerForm />
        </CardContent>
      </Card>
    </div>
  )
}
