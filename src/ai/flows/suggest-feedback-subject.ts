'use server';
/**
 * @fileOverview An AI agent that suggests a subject line for citizen feedback.
 *
 * - suggestFeedbackSubject - A function that generates a subject line based on the feedback message.
 * - SuggestFeedbackSubjectInput - The input type for the suggestFeedbackSubject function.
 * - SuggestFeedbackSubjectOutput - The return type for the suggestFeedbackSubject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFeedbackSubjectInputSchema = z.object({
  message: z.string().describe('The content of the citizen\'s feedback message.'),
});
export type SuggestFeedbackSubjectInput = z.infer<typeof SuggestFeedbackSubjectInputSchema>;

const SuggestFeedbackSubjectOutputSchema = z.object({
  subject: z.string().describe('A concise, descriptive subject line for the feedback.'),
});
export type SuggestFeedbackSubjectOutput = z.infer<typeof SuggestFeedbackSubjectOutputSchema>;

export async function suggestFeedbackSubject(input: SuggestFeedbackSubjectInput): Promise<SuggestFeedbackSubjectOutput> {
  return suggestFeedbackSubjectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFeedbackSubjectPrompt',
  input: {schema: SuggestFeedbackSubjectInputSchema},
  output: {schema: SuggestFeedbackSubjectOutputSchema},
  prompt: `Based on the following citizen feedback message, generate a short and descriptive subject line. The subject line should be no more than 10 words.

  Feedback Message:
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
