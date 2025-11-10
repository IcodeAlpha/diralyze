'use server';
/**
 * @fileOverview An AI agent that suggests responses to common citizen inquiries.
 *
 * - suggestResponse - A function that generates response suggestions for citizen inquiries.
 * - SuggestResponseInput - The input type for the suggestResponse function.
 * - SuggestResponseOutput - The return type for the suggestResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestResponseInputSchema = z.object({
  inquiry: z.string().describe('The citizen inquiry to generate a response for.'),
  context: z.string().optional().describe('Additional context or information relevant to the inquiry.'),
});
export type SuggestResponseInput = z.infer<typeof SuggestResponseInputSchema>;

const SuggestResponseOutputSchema = z.object({
  suggestedResponse: z.string().describe('The AI-suggested response to the citizen inquiry.'),
});
export type SuggestResponseOutput = z.infer<typeof SuggestResponseOutputSchema>;

export async function suggestResponse(input: SuggestResponseInput): Promise<SuggestResponseOutput> {
  return suggestResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestResponsePrompt',
  input: {schema: SuggestResponseInputSchema},
  output: {schema: SuggestResponseOutputSchema},
  prompt: `You are a helpful and efficient government employee responsible for responding to citizen inquiries.

  Based on the inquiry and any provided context, generate a concise and accurate response.

  Inquiry: {{{inquiry}}}
  Context: {{{context}}}

  Suggested Response:`,
});

const suggestResponseFlow = ai.defineFlow(
  {
    name: 'suggestResponseFlow',
    inputSchema: SuggestResponseInputSchema,
    outputSchema: SuggestResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
