import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/page-header'
import { FeedbackForm } from './feedback-form'

export default function FeedbackPage() {
  async function submitFeedback(data: {
    name: string
    email: string
    subject: string
    message: string
  }) {
    'use server'
    // In a real application, you would save this data to a database.
    console.log('Client communication logged:', data)
    // Here we will just return a success message.
    return { success: true, message: 'Thank you for logging your communication!' }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Client Communication Portal"
        description="Log interactions, notes, and feedback from clients."
      />
      <Card>
        <CardHeader>
          <CardTitle>Log a Communication</CardTitle>
          <CardDescription>
            Fill out the form below to log a new client interaction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FeedbackForm submitFeedback={submitFeedback} />
        </CardContent>
      </Card>
    </div>
  )
}
