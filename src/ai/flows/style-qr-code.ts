'use server';
/**
 * @fileOverview A flow to style a QR code using an AI image generation model.
 *
 * - styleQrCode - A function that takes QR code data and a style prompt to generate a stylized QR code.
 * - StyleQrCodeInput - The input type for the styleQrCode function.
 * - StyleQrCodeOutput - The return type for the styleQrCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const StyleQrCodeInputSchema = z.object({
  qrCodeDataUri: z
    .string()
    .describe(
      "The black and white QR code image as a data URI. Expected format: 'data:image/png;base64,<encoded_data>'."
    ),
  stylePrompt: z
    .string()
    .describe('A textual description of the desired visual style for the QR code.'),
});
export type StyleQrCodeInput = z.infer<typeof StyleQrCodeInputSchema>;

export const StyleQrCodeOutputSchema = z.object({
  styledQrCodeDataUri: z.string().describe('The stylized QR code as a data URI.'),
});
export type StyleQrCodeOutput = z.infer<typeof StyleQrCodeOutputSchema>;


export async function styleQrCode(input: StyleQrCodeInput): Promise<StyleQrCodeOutput> {
  return styleQrCodeFlow(input);
}


const styleQrCodeFlow = ai.defineFlow(
  {
    name: 'styleQrCodeFlow',
    inputSchema: StyleQrCodeInputSchema,
    outputSchema: StyleQrCodeOutputSchema,
  },
  async ({qrCodeDataUri, stylePrompt}) => {
    // This prompt instructs the model to creatively merge the style with the QR code
    // while maintaining scannability.
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: qrCodeDataUri}},
        {text: `Integrate the following style into the provided QR code. The style is: "${stylePrompt}". It is absolutely critical that the final image is still a valid, scannable QR code. The QR code's blocks must be clearly distinguishable. Do not alter the core structure of the QR code.`},
      ],
      config: {
        responseModalities: ['IMAGE'],
      },
    });

    if (!media.url) {
      throw new Error('AI did not return a stylized QR code image.');
    }

    return {
      styledQrCodeDataUri: media.url,
    };
  }
);
