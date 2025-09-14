'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating sales copy sections based on the Toca.AI landing page structure.
 *
 * - generateSalesCopy - A function that takes input text and generates sales copy sections.
 * - GenerateSalesCopyInput - The input type for the generateSalesCopy function.
 * - GenerateSalesCopyOutput - The return type for the generateSalesCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSalesCopyInputSchema = z.object({
  productDescription: z
    .string()
    .describe('A description of the product or service for which sales copy is to be generated.'),
  tone: z
    .string()
    .optional()
    .describe('The desired tone of the sales copy (e.g., motivational, personal).'),
  keywords: z.string().optional().describe('Keywords to guide headline and copy generation.'),
});

export type GenerateSalesCopyInput = z.infer<typeof GenerateSalesCopyInputSchema>;

const GenerateSalesCopyOutputSchema = z.object({
  headline: z.string().describe('A compelling headline for the landing page.'),
  subHeadline: z.string().describe('A reinforcing sub-headline.'),
  problem: z.string().describe('Sales copy section addressing the customer’s problem.'),
  solution: z.string().describe('Sales copy section presenting the product as the solution.'),
  benefits: z.string().describe('Sales copy section highlighting the benefits of the product.'),
  socialProof: z.string().describe('Sales copy section providing social proof (testimonials, results).'),
  offer: z.string().describe('Sales copy section detailing the offer, price, and bonuses.'),
  guarantee: z.string().describe('Sales copy section explaining the satisfaction guarantee.'),
  faq: z.string().describe('Sales copy section answering frequently asked questions.'),
});

export type GenerateSalesCopyOutput = z.infer<typeof GenerateSalesCopyOutputSchema>;

export async function generateSalesCopy(input: GenerateSalesCopyInput): Promise<GenerateSalesCopyOutput> {
  return generateSalesCopyFlow(input);
}

const generateSalesCopyPrompt = ai.definePrompt({
  name: 'generateSalesCopyPrompt',
  input: {schema: GenerateSalesCopyInputSchema},
  output: {schema: GenerateSalesCopyOutputSchema},
  prompt: `You are an expert copywriter specializing in landing pages that follow the Toca.AI structure.

  Based on the following product description, generate compelling sales copy sections:

  Product Description: {{{productDescription}}}

  Desired Tone: {{tone}}

  Keywords: {{keywords}}

  The landing page should include the following sections:

  *   Headline: A strong headline that promises a transformation.
  *   Sub-Headline: A reinforcing sub-headline that adds a benefit.
  *   Problem: Identify the customer's pain points and frustrations.
  *   Solution: Present the product/service as the solution to their problems.
  *   Benefits: Clearly state the benefits the customer will gain.
  *   Social Proof: Include testimonials, numbers, or results from other customers.
  *   Offer: Detail the offer, pricing, and any bonuses.
  *   Guarantee: Explain the satisfaction guarantee or refund policy.
  *   FAQ: Answer frequently asked questions and address potential objections.

  Make the tone {{tone}}, using simple language, showing transformation and emotional connection.
  `,
});

const generateSalesCopyFlow = ai.defineFlow(
  {
    name: 'generateSalesCopyFlow',
    inputSchema: GenerateSalesCopyInputSchema,
    outputSchema: GenerateSalesCopyOutputSchema,
  },
  async input => {
    const {output} = await generateSalesCopyPrompt(input);
    return output!;
  }
);
