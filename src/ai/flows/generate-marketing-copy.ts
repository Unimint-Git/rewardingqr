'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate marketing copy for a QR code.
 *
 * The flow takes a description of the QR code's content and returns suggested marketing copy.
 * - generateMarketingCopy - A function that generates marketing copy for a QR code.
 */

import {ai} from '@/ai/genkit';
import {
  GenerateMarketingCopyInputSchema,
  GenerateMarketingCopyOutputSchema,
  type GenerateMarketingCopyInput,
  type GenerateMarketingCopyOutput,
} from '@/ai/schemas';

export async function generateMarketingCopy(
  input: GenerateMarketingCopyInput
): Promise<GenerateMarketingCopyOutput> {
  return generateMarketingCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingCopyPrompt',
  input: {schema: GenerateMarketingCopyInputSchema},
  output: {schema: GenerateMarketingCopyOutputSchema},
  prompt: `You are an expert marketing copywriter. Generate compelling marketing copy to promote a QR code with the following content description: {{{contentDescription}}}. The copy should be short, attention-grabbing, and encourage people to scan the QR code.`,
});

const generateMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateMarketingCopyFlow',
    inputSchema: GenerateMarketingCopyInputSchema,
    outputSchema: GenerateMarketingCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
