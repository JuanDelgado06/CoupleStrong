'use server';
/**
 * @fileOverview Analyzes a nutrition label image to extract protein content and calories.
 *
 * - analyzeNutritionLabel - A function that handles the nutrition label analysis.
 * - AnalyzeNutritionLabelInput - The input type for the analyzeNutritionLabel function.
 * - AnalyzeNutritionLabelOutput - The return type for the analyzeNutritionLabel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeNutritionLabelInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a nutrition label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeNutritionLabelInput = z.infer<typeof AnalyzeNutritionLabelInputSchema>;

const AnalyzeNutritionLabelOutputSchema = z.object({
  proteinGrams: z.number().describe('The amount of protein in grams found on the label.'),
  calories: z.number().describe('The amount of calories found on the label.'),
});
export type AnalyzeNutritionLabelOutput = z.infer<typeof AnalyzeNutritionLabelOutputSchema>;

export async function analyzeNutritionLabel(input: AnalyzeNutritionLabelInput): Promise<AnalyzeNutritionLabelOutput> {
  return analyzeNutritionLabelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNutritionLabelPrompt',
  input: {schema: AnalyzeNutritionLabelInputSchema},
  output: {schema: AnalyzeNutritionLabelOutputSchema},
  model: 'googleai/gemini-pro-vision',
  prompt: `You are an expert at reading and interpreting nutrition labels from images.

Analyze the provided image of a nutrition label and identify the amount of protein per serving and the calories per serving.
Return only the numbers. For example, if the label says "Protein 25g" and "Calories 120", return { proteinGrams: 25, calories: 120 }.

Image: {{media url=photoDataUri}}`,
});

const analyzeNutritionLabelFlow = ai.defineFlow(
  {
    name: 'analyzeNutritionLabelFlow',
    inputSchema: AnalyzeNutritionLabelInputSchema,
    outputSchema: AnalyzeNutritionLabelOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
