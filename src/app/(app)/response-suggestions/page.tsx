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
        title="AI Response Suggestions"
        description="Generate helpful responses to common citizen inquiries."
      />
      <Card>
        <CardHeader>
          <CardTitle>Get a Response Suggestion</CardTitle>
          <CardDescription>
            Enter a citizen's inquiry to get an AI-powered response suggestion.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SuggestionForm />
        </CardContent>
      </Card>
    </div>
  )
}
