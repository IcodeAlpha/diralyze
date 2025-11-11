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
});
export type SummarizePolicyBriefOutput = z.infer<typeof SummarizePolicyBriefOutputSchema>;

export async function summarizePolicyBrief(input: SummarizePolicyBriefInput): Promise<SummarizePolicyBriefOutput> {
  return summarizePolicyBriefFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePolicyBriefPrompt',
  input: {schema: SummarizePolicyBriefInputSchema},
  output: {schema: SummarizePolicyBriefOutputSchema},
  prompt: `You are an expert business analyst. Please provide a concise summary of the following document, highlighting the key insights, action items, and financial implications.\n\nDocument:\n{{{policyDocument}}}`,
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
