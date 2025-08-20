'use server';
/**
 * @fileOverview Diagnoses crop diseases from an image and provides treatment recommendations.
 *
 * - diagnoseCropDisease - A function that takes an image of a diseased plant and returns a diagnosis.
 * - DiagnoseCropDiseaseInput - The input type for the diagnoseCropDisease function.
 * - DiagnoseCropDiseaseOutput - The return type for the diagnoseCropDisease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnoseCropDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a diseased plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  language: z.string().describe('The language for the diagnosis results.'),
});
export type DiagnoseCropDiseaseInput = z.infer<typeof DiagnoseCropDiseaseInputSchema>;

const DiagnoseCropDiseaseOutputSchema = z.object({
  disease: z.string().describe('The identified disease name.'),
  confidence: z.number().describe('A confidence score for the diagnosis (0-1).'),
  description: z.string().describe('A detailed description of the disease and its symptoms.'),
  treatment: z.string().describe('Recommended treatment methods for the disease.'),
  prevention: z.string().describe('Preventative measures to avoid the disease in the future.'),
});
export type DiagnoseCropDiseaseOutput = z.infer<typeof DiagnoseCropDiseaseOutputSchema>;

export async function diagnoseCropDisease(input: DiagnoseCropDiseaseInput): Promise<DiagnoseCropDiseaseOutput> {
  return diagnoseCropDiseaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseCropDiseasePrompt',
  input: {schema: DiagnoseCropDiseaseInputSchema},
  output: {schema: DiagnoseCropDiseaseOutputSchema},
  prompt: `You are an expert agricultural pathologist. Analyze the provided image of a plant and provide a diagnosis in {{{language}}}.

  Photo: {{media url=photoDataUri}}

  Your response should include the following:
  - Disease: [Identify the disease name]
  - Confidence: [Provide a confidence score, e.g., 0.95]
  - Description: [Give a detailed description of the disease and its symptoms based on the image.]
  - Treatment: [List actionable organic and chemical treatment methods.]
  - Prevention: [List preventative measures.]`,
});

const diagnoseCropDiseaseFlow = ai.defineFlow(
  {
    name: 'diagnoseCropDiseaseFlow',
    inputSchema: DiagnoseCropDiseaseInputSchema,
    outputSchema: DiagnoseCropDiseaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
