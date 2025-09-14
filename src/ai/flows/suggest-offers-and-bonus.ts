'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting offer and bonus structures
 * to enhance the perceived value of a music course.
 *
 * - suggestOffersAndBonus - A function that uses AI to generate offer and bonus suggestions.
 * - SuggestOffersAndBonusInput - The input type for the suggestOffersAndBonus function.
 * - SuggestOffersAndBonusOutput - The return type for the suggestOffersAndBonus function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOffersAndBonusInputSchema = z.object({
  courseName: z.string().describe('The name of the music course.'),
  courseDescription: z.string().describe('A brief description of the music course.'),
  targetAudience: z.string().describe('The target audience for the music course.'),
});
export type SuggestOffersAndBonusInput = z.infer<typeof SuggestOffersAndBonusInputSchema>;

const SuggestOffersAndBonusOutputSchema = z.object({
  offerSuggestions: z.array(z.string()).describe('A list of suggested offer structures.'),
  bonusSuggestions: z.array(z.string()).describe('A list of suggested bonus structures.'),
});
export type SuggestOffersAndBonusOutput = z.infer<typeof SuggestOffersAndBonusOutputSchema>;

export async function suggestOffersAndBonus(input: SuggestOffersAndBonusInput): Promise<SuggestOffersAndBonusOutput> {
  return suggestOffersAndBonusFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOffersAndBonusPrompt',
  input: {schema: SuggestOffersAndBonusInputSchema},
  output: {schema: SuggestOffersAndBonusOutputSchema},
  prompt: `You are a marketing expert specializing in creating compelling offers and bonuses for online courses.

  Based on the following information about the music course, suggest several offer and bonus structures that would enhance its perceived value and attract more students.

  Course Name: {{{courseName}}}
  Course Description: {{{courseDescription}}}
  Target Audience: {{{targetAudience}}}

  Provide at least 3 offer suggestions and 3 bonus suggestions.
  Each suggestion should be a short, concise string.
  `,
});

const suggestOffersAndBonusFlow = ai.defineFlow(
  {
    name: 'suggestOffersAndBonusFlow',
    inputSchema: SuggestOffersAndBonusInputSchema,
    outputSchema: SuggestOffersAndBonusOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
