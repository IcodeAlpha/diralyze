'use server';
/**
 * @fileOverview Summarizes complex business documents into concise briefs.
 *
 * - summarizePolicyBrief - A function that handles the summarization process.
 * - SummarizePolicyBriefInput - The input type for the summarizePolicyBrief function.
 * - SummarizePolicyBriefOutput - The return type for the summarizePolicyBrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePolicyBriefInputSchema = z.object({
  policyDocument: z
    .string()
    .describe('The complete text of the business document to be summarized.'),
});
export type SummarizePolicyBriefInput = z.infer<typeof SummarizePolicyBriefInputSchema>;

const SummarizePolicyBriefOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the key points in the business document.'),
  keyDates: z
    .array(z.string())
    .describe('A list of important dates or deadlines mentioned in the document.'),
  complianceRequirements: z
    .array(z.string())
    .describe('A list of specific compliance actions or requirements for the business.'),
  potentialRisks: z
    .array(z.string())
    .describe('A list of potential risks or penalties for non-compliance.'),
});
export type SummarizePolicyBriefOutput = z.infer<typeof SummarizePolicyBriefOutputSchema>;

export async function summarizePolicyBrief(input: SummarizePolicyBriefInput): Promise<SummarizePolicyBriefOutput> {
  return summarizePolicyBriefFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePolicyBriefPrompt',
  input: {schema: SummarizePolicyBriefInputSchema},
  output: {schema: SummarizePolicyBriefOutputSchema},
  prompt: `You are an expert legal and business analyst specializing in Kenyan policy. Analyze the following document and provide a structured analysis.

Document:
{{{policyDocument}}}

Please extract the following information:
1.  A concise summary of the document's purpose and key implications.
2.  A list of all critical dates, deadlines, or timelines mentioned.
3.  A bulleted list of specific actions or requirements for compliance.
4.  A bulleted list of potential risks, fines, or penalties associated with non-compliance.
`,
});

const summarizePolicyBriefFlow = ai.defineFlow(
  {
    name: 'summarizePolicyBriefFlow',
    inputSchema: SummarizePolicyBriefInputSchema,
    outputSchema: SummarizePolicyBriefOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
