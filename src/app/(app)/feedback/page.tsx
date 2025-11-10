import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { FeedbackForm } from './feedback-form'
import { toast } from '@/components/ui/use-toast'

export default function FeedbackPage() {
  async function submitFeedback(data: {
    name: string
    email: string
    subject: string
    message: string
  }) {
    'use server'
    // In a real application, you would save this data to a database.
    console.log('Feedback submitted:', data)
    // Here we will just return a success message.
    return { success: true, message: 'Thank you for your feedback!' }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Citizen Feedback Portal"
        description="Submit your feedback on policies and public services."
      />
      <Card>
        <CardHeader>
          <CardTitle>Submit Feedback</CardTitle>
          <CardDescription>
            We value your input. Please fill out the form below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FeedbackForm submitFeedback={submitFeedback} />
        </CardContent>
      </Card>
    </div>
  )
}
