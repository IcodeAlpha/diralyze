'use client'

import { summarizePolicyBrief } from '@/ai/flows/summarize-policy-briefs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { Gavel, Loader2 } from 'lucide-react'
import { useState } from 'react'

export function SummarizerForm() {
  const [file, setFile] = useState<File | null>(null)
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleSummarize = async () => {
    if (!file) {
      toast({
        title: 'File Required',
        description: 'Please select a document to analyze.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setSummary('')

    try {
      const fileContent = await file.text()
      const result = await summarizePolicyBrief({
        policyDocument: fileContent,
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
        <Label htmlFor="policy-file">Policy Document</Label>
        <div className="flex gap-4">
          <Input
            id="policy-file"
            type="file"
            onChange={handleFileChange}
            disabled={isLoading}
            className="cursor-pointer"
            accept=".txt,.md,.pdf,.docx"
          />
        </div>
        {file && (
          <p className="text-sm text-muted-foreground">
            Selected file: {file.name}
          </p>
        )}
      </div>
      <Button onClick={handleSummarize} disabled={isLoading || !file}>
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Gavel className="mr-2 h-4 w-4" />
        )}
        Analyze Document
      </Button>

      {isLoading && (
        <div className="space-y-4 rounded-lg border bg-card p-6">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <h3 className="text-lg font-semibold tracking-tight">
              Analyzing Document...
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
              <Gavel className="text-accent" />
              AI-Generated Analysis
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
