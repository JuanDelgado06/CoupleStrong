'use server';

/**
 * @fileOverview A flow for generating a weekly diet plan based on macronutrient targets.
 *
 * - generateWeeklyDiet - A function that generates a weekly diet plan.
 * - WeeklyDietInput - The input type for the generateWeeklyDiet function.
 * - WeeklyDietOutput - The return type for the generateWeeklyDiet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { MealPlan, WeeklyDiet } from '@/types';

const MealPlanSchema = z.object({
    breakfast: z.string().describe('The breakfast meal for the day.'),
    lunch: z.string().describe('The lunch meal for the day.'),
    dinner: z.string().describe('The dinner meal for the day.'),
});

const WeeklyDietSchema = z.object({
  lunes: MealPlanSchema,
  martes: MealPlanSchema,
  miércoles: MealPlanSchema,
  jueves: MealPlanSchema,
  viernes: MealPlanSchema,
  sábado: MealPlanSchema,
  domingo: MealPlanSchema,
});


const WeeklyDietInputSchema = z.object({
  calories: z.number().describe('Target daily calories.'),
  protein: z.number().describe('Target daily protein in grams.'),
  carbs: z.number().describe('Target daily carbohydrates in grams.'),
  fat: z.number().describe('Target daily fat in grams.'),
});

export type WeeklyDietInput = z.infer<typeof WeeklyDietInputSchema>;
export type WeeklyDietOutput = WeeklyDiet;

export async function generateWeeklyDiet(
  input: WeeklyDietInput
): Promise<WeeklyDietOutput> {
  return generateWeeklyDietFlow(input);
}

const dietPrompt = ai.definePrompt({
  name: 'generateWeeklyDietPrompt',
  input: {schema: WeeklyDietInputSchema},
  output: {schema: WeeklyDietSchema},
  prompt: `You are an expert nutritionist. Create a varied and healthy 7-day meal plan based on the following macronutrient targets.

Provide specific, actionable meal suggestions for breakfast, lunch, and dinner for each day of the week. Do not use placeholders like "leftovers". Each meal should be unique.

Make sure the total daily intake approximately matches the user's goals.

Targets:
- Calories: {{{calories}}}
- Protein: {{{protein}}}g
- Carbohydrates: {{{carbs}}}g
- Fat: {{{fat}}}g

Generate the diet plan now.`,
});

const generateWeeklyDietFlow = ai.defineFlow(
  {
    name: 'generateWeeklyDietFlow',
    inputSchema: WeeklyDietInputSchema,
    outputSchema: WeeklyDietSchema,
  },
  async input => {
    const {output} = await dietPrompt(input);
    return output!;
  }
);
