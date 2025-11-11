import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { SuggestionForm } from './suggestion-form'

export default function ResponseSuggestionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Email Assistant"
        description="Generate professional and effective emails for client communication."
      />
      <Card>
        <CardHeader>
          <CardTitle>Draft an Email</CardTitle>
          <CardDescription>
            Enter a client's inquiry to get an AI-powered draft email response.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SuggestionForm />
        </CardContent>
      </Card>
    </div>
  )
}
