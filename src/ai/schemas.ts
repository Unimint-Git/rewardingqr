import {z} from 'genkit';

/**
 * Schemas for generateMarketingCopy flow
 */
export const GenerateMarketingCopyInputSchema = z.object({
  contentDescription: z
    .string()
    .describe('A description of the content the QR code links to.'),
});
export type GenerateMarketingCopyInput = z.infer<
  typeof GenerateMarketingCopyInputSchema
>;

export const GenerateMarketingCopyOutputSchema = z.object({
  marketingCopy: z
    .string()
    .describe('Suggested marketing copy to promote the QR code and its content.'),
});
export type GenerateMarketingCopyOutput = z.infer<
  typeof GenerateMarketingCopyOutputSchema
>;

/**
 * Schemas for styleQrCode flow
 */
export const StyleQrCodeInputSchema = z.object({
  qrCodeDataUri: z
    .string()
    .describe(
      "The black and white QR code image as a data URI. Expected format: 'data:image/png;base64,<encoded_data>'."
    ),
  stylePrompt: z
    .string()
    .describe(
      'A textual description of the desired visual style for the QR code.'
    ),
});
export type StyleQrCodeInput = z.infer<typeof StyleQrCodeInputSchema>;

export const StyleQrCodeOutputSchema = z.object({
  styledQrCodeDataUri: z
    .string()
    .describe('The stylized QR code as a data URI.'),
});
export type StyleQrCodeOutput = z-infer<typeof StyleQrCodeOutputSchema>;
