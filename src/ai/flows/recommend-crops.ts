'use server';
/**
 * @fileOverview An AI agent that recommends crops based on farm details.
 *
 * - recommendCrops - A function that handles the crop recommendation process.
 * - RecommendCropsInput - The input type for the recommendCrops function.
 * - RecommendCropsOutput - The return type for the recommendCrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCropsInputSchema = z.object({
  state: z.string().describe('The state where the farm is located.'),
  district: z.string().describe('The district where the farm is located.'),
  soilType: z.string().describe('The type of soil on the farm.'),
  farmSize: z.string().describe('The size of the farm in acres.'),
  plantingMonth: z.string().describe('The month in which crops will be planted.'),
});
export type RecommendCropsInput = z.infer<typeof RecommendCropsInputSchema>;

const RecommendCropsOutputSchema = z.object({
  cropRecommendations: z.array(
    z.object({
      cropName: z.string().describe('The name of the recommended crop.'),
      reasoning: z.string().describe('The reasoning for recommending this crop.'),
      marketPotential: z.string().describe('The market potential of this crop.'),
    })
  ).describe('An array of crop recommendations.'),
});
export type RecommendCropsOutput = z.infer<typeof RecommendCropsOutputSchema>;

export async function recommendCrops(input: RecommendCropsInput): Promise<RecommendCropsOutput> {
  return recommendCropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCropsPrompt',
  input: {schema: RecommendCropsInputSchema},
  output: {schema: RecommendCropsOutputSchema},
  prompt: `You are an advanced agricultural advisor for Indian farmers. Based on the following farm data, recommend the top 2 most suitable crops.

Farm Data:
- Location: {{state}}, {{district}}
- Soil Type: {{soilType}}
- Farm Size: {{farmSize}} acres
- Planting Month: {{plantingMonth}}

Respond in simple JSON format.

For each crop, provide:
- cropName: [Name of the Crop]
- reasoning: [Explain why this crop is suitable for the given conditions.]
- marketPotential: [Briefly describe its market demand and profitability.]`,
});

const recommendCropsFlow = ai.defineFlow(
  {
    name: 'recommendCropsFlow',
    inputSchema: RecommendCropsInputSchema,
    outputSchema: RecommendCropsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
