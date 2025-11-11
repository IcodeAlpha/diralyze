'use client'

import { suggestResponse } from '@/ai/flows/suggest-responses-to-inquiries'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Bot, Loader2, Sparkles } from 'lucide-react'
import { useState } from 'react'

export function SuggestionForm() {
  const [inquiry, setInquiry] = useState('')
  const [context, setContext] = useState('')
  const [suggestion, setSuggestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSuggest = async () => {
    if (!inquiry.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please enter a client inquiry to draft a response.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setSuggestion('')

    try {
      const result = await suggestResponse({
        inquiry,
        context,
      })
      setSuggestion(result.suggestedResponse)
    } catch (error) {
      console.error('Suggestion error:', error)
      toast({
        title: 'Error',
        description:
          'Failed to generate suggestion. Please check the console for details.',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        <div className="space-y-2">
          <Label htmlFor="inquiry">Client's Message or Question</Label>
          <Textarea
            id="inquiry"
            placeholder="e.g., 'Can we get a discount for an annual subscription?'"
            className="min-h-[100px] text-base"
            value={inquiry}
            onChange={(e) => setInquiry(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="context">Drafting Context (Optional)</Label>
          <Textarea
            id="context"
            placeholder="e.g., 'This is a high-value client. We can offer a 15% discount.'"
            className="min-h-[100px] text-base"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            disabled={isLoading}
          />
        </div>
      </div>
      <Button onClick={handleSuggest} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Bot className="mr-2 h-4 w-4" />
        )}
        Draft Email
      </Button>

      {isLoading && (
        <div className="space-y-4 rounded-lg border bg-card p-6">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <h3 className="text-lg font-semibold tracking-tight">
              AI is Drafting...
            </h3>
          </div>
          <p className="text-muted-foreground">
            The assistant is crafting a response. This may take a moment.
          </p>
        </div>
      )}

      {suggestion && (
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              Suggested Email Draft
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-foreground/90">
              {suggestion}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
