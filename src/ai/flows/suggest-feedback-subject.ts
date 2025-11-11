'use server';
/**
 * @fileOverview An AI agent that suggests a subject line for client communication logs.
 *
 * - suggestFeedbackSubject - A function that generates a subject line based on an interaction summary.
 * - SuggestFeedbackSubjectInput - The input type for the suggestFeedbackSubject function.
 * - SuggestFeedbackSubjectOutput - The return type for the suggestFeedbackSubject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFeedbackSubjectInputSchema = z.object({
  message: z.string().describe('The content of the client interaction summary.'),
});
export type SuggestFeedbackSubjectInput = z.infer<typeof SuggestFeedbackSubjectInputSchema>;

const SuggestFeedbackSubjectOutputSchema = z.object({
  subject: z.string().describe('A concise, descriptive subject line for the interaction log.'),
});
export type SuggestFeedbackSubjectOutput = z.infer<typeof SuggestFeedbackSubjectOutputSchema>;

export async function suggestFeedbackSubject(input: SuggestFeedbackSubjectInput): Promise<SuggestFeedbackSubjectOutput> {
  return suggestFeedbackSubjectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFeedbackSubjectPrompt',
  input: {schema: SuggestFeedbackSubjectInputSchema},
  output: {schema: SuggestFeedbackSubjectOutputSchema},
  prompt: `Based on the following client interaction summary, generate a short and descriptive subject line for an internal log. The subject line should be no more than 10 words.

  Interaction Summary:
  {{{message}}}

  Subject:`,
});

const suggestFeedbackSubjectFlow = ai.defineFlow(
  {
    name: 'suggestFeedbackSubjectFlow',
    inputSchema: SuggestFeedbackSubjectInputSchema,
    outputSchema: SuggestFeedbackSubjectOutputSchema,
  },
  async input => {
    if (!input.message) {
      return { subject: '' };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
