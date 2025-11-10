'use client'

import { summarizePolicyBrief } from '@/ai/flows/summarize-policy-briefs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/use-toast'
import { Loader2, Sparkles } from 'lucide-react'
import { useState } from 'react'

export function SummarizerForm() {
  const [documentText, setDocumentText] = useState('')
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSummarize = async () => {
    if (!documentText.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please paste some document text to summarize.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setSummary('')

    try {
      const result = await summarizePolicyBrief({
        policyDocument: documentText,
      })
      setSummary(result.summary)
    } catch (error) {
      console.error('Summarization error:', error)
      toast({
        title: 'Error',
        description:
          'Failed to generate summary. Please check the console for details.',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Textarea
          placeholder="Paste your policy document here..."
          className="min-h-[200px] text-base"
          value={documentText}
          onChange={(e) => setDocumentText(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <Button onClick={handleSummarize} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Generate Summary
      </Button>

      {isLoading && (
        <div className="space-y-4 rounded-lg border bg-card p-6">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <h3 className="text-lg font-semibold tracking-tight">
              Generating Summary...
            </h3>
          </div>
          <p className="text-muted-foreground">
            AI is analyzing the document. This may take a moment.
          </p>
        </div>
      )}

      {summary && (
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              AI-Generated Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-foreground/90">
              {summary}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
