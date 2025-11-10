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
        title="AI Policy Summarizer"
        description="Generates concise summaries of complex policy documents."
      />
      <Card>
        <CardHeader>
          <CardTitle>Summarize a Document</CardTitle>
          <CardDescription>
            Paste the full text of a policy document below to get an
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
