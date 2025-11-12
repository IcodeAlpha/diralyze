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
            Get an AI-powered breakdown of any policy or legal text. The
            analysis will extract a concise summary, key dates, compliance
            requirements, and potential risks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SummarizerForm />
        </CardContent>
      </Card>
    </div>
  )
}
