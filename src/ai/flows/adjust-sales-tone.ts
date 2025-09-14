'use server';

/**
 * @fileOverview A flow to adjust the tone of sales copy to be motivational and personal.
 *
 * - adjustSalesTone - A function that adjusts the tone of sales copy.
 * - AdjustSalesToneInput - The input type for the adjustSalesTone function.
 * - AdjustSalesToneOutput - The return type for the adjustSalesTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustSalesToneInputSchema = z.object({
  salesCopy: z.string().describe('The sales copy to adjust.'),
});
export type AdjustSalesToneInput = z.infer<typeof AdjustSalesToneInputSchema>;

const AdjustSalesToneOutputSchema = z.object({
  adjustedSalesCopy: z.string().describe('The sales copy with adjusted tone.'),
});
export type AdjustSalesToneOutput = z.infer<typeof AdjustSalesToneOutputSchema>;

export async function adjustSalesTone(input: AdjustSalesToneInput): Promise<AdjustSalesToneOutput> {
  return adjustSalesToneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustSalesTonePrompt',
  input: {schema: AdjustSalesToneInputSchema},
  output: {schema: AdjustSalesToneOutputSchema},
  prompt: `Please adjust the following sales copy to be motivational and personal, using simple language to emphasize transformation and create an emotional connection with potential students.\n\nSales Copy: {{{salesCopy}}}`,
});

const adjustSalesToneFlow = ai.defineFlow(
  {
    name: 'adjustSalesToneFlow',
    inputSchema: AdjustSalesToneInputSchema,
    outputSchema: AdjustSalesToneOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
