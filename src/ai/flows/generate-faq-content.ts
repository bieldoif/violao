'use server';

/**
 * @fileOverview A flow to generate FAQ content for a sales page related to learning music by ear.
 *
 * - generateFaqContent - A function that generates common questions and answers for the FAQ section.
 * - GenerateFaqContentInput - The input type for the generateFaqContent function.
 * - GenerateFaqContentOutput - The return type for the generateFaqContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFaqContentInputSchema = z.object({
  topic: z
    .string()
    .describe(
      'The topic for generating frequently asked questions and answers. For example: Learning music by ear.'
    ),
});
export type GenerateFaqContentInput = z.infer<typeof GenerateFaqContentInputSchema>;

const GenerateFaqContentOutputSchema = z.object({
  faqContent: z
    .string()
    .describe('The generated FAQ content with questions and answers.'),
});
export type GenerateFaqContentOutput = z.infer<typeof GenerateFaqContentOutputSchema>;

export async function generateFaqContent(input: GenerateFaqContentInput): Promise<GenerateFaqContentOutput> {
  return generateFaqContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFaqContentPrompt',
  input: {schema: GenerateFaqContentInputSchema},
  output: {schema: GenerateFaqContentOutputSchema},
  prompt: `You are an expert in creating compelling FAQ content for online courses.

  Based on the topic provided, generate a list of frequently asked questions and detailed, helpful answers.

  Topic: {{{topic}}}

  Format the output as a string that contains questions and their corresponding answers. Each question should be followed by its answer.
  `,
});

const generateFaqContentFlow = ai.defineFlow(
  {
    name: 'generateFaqContentFlow',
    inputSchema: GenerateFaqContentInputSchema,
    outputSchema: GenerateFaqContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
