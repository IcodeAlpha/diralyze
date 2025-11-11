'use server';
/**
 * @fileOverview An AI agent that suggests email responses to client inquiries.
 *
 * - suggestResponse - A function that generates response suggestions for client inquiries.
 * - SuggestResponseInput - The input type for the suggestResponse function.
 * - SuggestResponseOutput - The return type for the suggestResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestResponseInputSchema = z.object({
  inquiry: z.string().describe('The client inquiry to generate a response for.'),
  context: z.string().optional().describe('Additional context or key points to include in the email.'),
});
export type SuggestResponseInput = z.infer<typeof SuggestResponseInputSchema>;

const SuggestResponseOutputSchema = z.object({
  suggestedResponse: z.string().describe('The AI-suggested email draft to the client.'),
});
export type SuggestResponseOutput = z.infer<typeof SuggestResponseOutputSchema>;

export async function suggestResponse(input: SuggestResponseInput): Promise<SuggestResponseOutput> {
  return suggestResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestResponsePrompt',
  input: {schema: SuggestResponseInputSchema},
  output: {schema: SuggestResponseOutputSchema},
  prompt: `You are a helpful and professional business communication assistant. Your role is to draft clear, concise, and polite emails to clients.

  Based on the client's inquiry and any provided context, generate a professional email response.

  Client Inquiry: {{{inquiry}}}
  Drafting Context: {{{context}}}

  Suggested Email Draft:`,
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
