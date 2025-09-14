'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating compelling sales headlines.
 *
 * It includes:
 * - GenerateSalesHeadlineInput: The input type for the generateSalesHeadline function.
 * - GenerateSalesHeadlineOutput: The output type for the generateSalesHeadline function.
 * - generateSalesHeadline: An async function that calls the generateSalesHeadlineFlow to generate a sales headline.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSalesHeadlineInputSchema = z.object({
  courseName: z.string().describe('The name of the music course.'),
  transformation: z.string().describe('The main transformation the course offers.'),
  targetAudience: z.string().describe('The target audience for the course.'),
  desiredTone: z.string().describe('The desired tone of the headline (e.g., strong, clear, motivational).'),
});
export type GenerateSalesHeadlineInput = z.infer<typeof GenerateSalesHeadlineInputSchema>;

const GenerateSalesHeadlineOutputSchema = z.object({
  headline: z.string().describe('A compelling sales headline for the music course.'),
});
export type GenerateSalesHeadlineOutput = z.infer<typeof GenerateSalesHeadlineOutputSchema>;

export async function generateSalesHeadline(input: GenerateSalesHeadlineInput): Promise<GenerateSalesHeadlineOutput> {
  return generateSalesHeadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSalesHeadlinePrompt',
  input: {schema: GenerateSalesHeadlineInputSchema},
  output: {schema: GenerateSalesHeadlineOutputSchema},
  prompt: `You are an expert copywriter specializing in creating high-converting headlines for online courses.

  Based on the information provided, generate a compelling sales headline that will grab the attention of potential students.

  Course Name: {{{courseName}}}
  Transformation: {{{transformation}}}
  Target Audience: {{{targetAudience}}}
  Desired Tone: {{{desiredTone}}}

  Headline:`, // The prompt has been updated to only generate the headline to satisfy the user's request
});

const generateSalesHeadlineFlow = ai.defineFlow(
  {
    name: 'generateSalesHeadlineFlow',
    inputSchema: GenerateSalesHeadlineInputSchema,
    outputSchema: GenerateSalesHeadlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
