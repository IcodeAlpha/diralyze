'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import React from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { suggestFeedbackSubject } from '@/ai/flows/suggest-feedback-subject'

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  subject: z.string().min(5, {
    message: 'Subject must be at least 5 characters.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
})

type FeedbackFormValues = z.infer<typeof formSchema>

interface FeedbackFormProps {
  submitFeedback: (
    data: FeedbackFormValues
  ) => Promise<{ success: boolean; message: string }>
}

export function FeedbackForm({ submitFeedback }: FeedbackFormProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuggesting, setIsSuggesting] = React.useState(false)

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  const messageValue = form.watch('message')

  async function onSubmit(values: FeedbackFormValues) {
    setIsSubmitting(true)
    const result = await submitFeedback(values)
    setIsSubmitting(false)

    if (result.success) {
      toast({
        title: 'Success!',
        description: result.message,
        variant: 'default',
      })
      form.reset()
    } else {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      })
    }
  }

  const handleSuggestSubject = async () => {
    setIsSuggesting(true)
    try {
      const result = await suggestFeedbackSubject({ message: messageValue })
      if (result.subject) {
        form.setValue('subject', result.subject, { shouldValidate: true })
      }
    } catch (error) {
      console.error('Failed to suggest subject', error)
      toast({
        title: 'Error',
        description: 'Could not generate a subject suggestion.',
        variant: 'destructive',
      })
    } finally {
      setIsSuggesting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input placeholder="john.doe@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Type your message here."
                  className="min-h-[150px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <div className="flex items-center gap-2">
                <FormControl>
                  <Input
                    placeholder="Regarding policy..."
                    {...field}
                    className="flex-grow"
                  />
                </FormControl>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSuggestSubject}
                  disabled={isSuggesting || !messageValue || messageValue.length < 10}
                >
                  {isSuggesting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Suggest
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Feedback
        </Button>
      </form>
    </Form>
  )
}
