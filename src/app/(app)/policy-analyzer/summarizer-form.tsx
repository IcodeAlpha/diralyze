'use client'

import {
  summarizePolicyBrief,
  type SummarizePolicyBriefOutput,
} from '@/ai/flows/summarize-policy-briefs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { Gavel, Loader2, Calendar, AlertTriangle, CheckSquare } from 'lucide-react'
import { useState } from 'react'

export function SummarizerForm() {
  const [file, setFile] = useState<File | null>(null)
  const [analysis, setAnalysis] = useState<SummarizePolicyBriefOutput | null>(
    null
  )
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
    setAnalysis(null)

    try {
      const fileContent = await file.text()
      const result = await summarizePolicyBrief({
        policyDocument: fileContent,
      })
      setAnalysis(result)
    } catch (error) {
      console.error('Summarization error:', error)
      toast({
        title: 'Error',
        description:
          'Failed to generate analysis. Please check the console for details.',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="policy-file">Upload Document</Label>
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
        Generate Analysis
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
            AI is processing the document. This may take a moment.
          </p>
        </div>
      )}

      {analysis && (
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gavel className="text-accent" />
              AI-Generated Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-lg mb-2">Executive Summary</h4>
              <p className="whitespace-pre-wrap text-foreground/90">
                {analysis.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Key Dates & Deadlines
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-foreground/90">
                  {analysis.keyDates.map((date, i) => (
                    <li key={i}>{date}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <CheckSquare className="h-5 w-5 text-primary" />
                  Compliance Requirements
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-foreground/90">
                  {analysis.complianceRequirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Potential Risks & Penalties
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-foreground/90">
                {analysis.potentialRisks.map((risk, i) => (
                  <li key={i}>{risk}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
