'use server';

/**
 * @fileOverview Generates a weekly diet plan based on macronutrient targets.
 *
 * - generateWeeklyDietPlan - A function that generates a 7-day meal plan.
 * - WeeklyDietPlanInput - The input type for the generateWeeklyDietPlan function.
 * - WeeklyDietPlanOutput - The return type for the generateWeeklyDietPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WeeklyDietPlanInputSchema = z.object({
  calories: z.number().describe('Target daily calories.'),
  protein: z.number().describe('Target daily protein in grams.'),
  carbohydrates: z.number().describe('Target daily carbohydrates in grams.'),
  fat: z.number().describe('Target daily fat in grams.'),
  dietaryRestrictions: z.string().describe('Any dietary restrictions (e.g., vegetarian, gluten-free, none).')
});
export type WeeklyDietPlanInput = z.infer<typeof WeeklyDietPlanInputSchema>;

const MealPlanSchema = z.object({
    breakfast: z.string().describe("Suggestion for breakfast for that day."),
    lunch: z.string().describe("Suggestion for lunch for that day."),
    dinner: z.string().describe("Suggestion for dinner for that day."),
});

const WeeklyDietPlanOutputSchema = z.object({
  weeklyPlan: z.object({
    monday: MealPlanSchema,
    tuesday: MealPlanSchema,
    wednesday: MealPlanSchema,
    thursday: MealPlanSchema,
    friday: MealPlanSchema,
    saturday: MealPlanSchema,
    sunday: MealPlanSchema,
  }).describe('A 7-day meal plan with breakfast, lunch, and dinner for each day.')
});
export type WeeklyDietPlanOutput = z.infer<typeof WeeklyDietPlanOutputSchema>;

export async function generateWeeklyDietPlan(input: WeeklyDietPlanInput): Promise<WeeklyDietPlanOutput> {
  return weeklyDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weeklyDietPlanPrompt',
  input: { schema: WeeklyDietPlanInputSchema },
  output: { schema: WeeklyDietPlanOutputSchema },
  prompt: `You are an expert nutritionist. Create a healthy, varied, and delicious 7-day meal plan based on the following daily macronutrient targets.

Provide three meals per day: breakfast, lunch, and dinner.

Target Calories: {{{calories}}}
Target Protein: {{{protein}}}g
Target Carbohydrates: {{{carbohydrates}}}g
Target Fat: {{{fat}}}g
Dietary Restrictions: {{{dietaryRestrictions}}}

Ensure the meals for each day collectively meet the approximate macronutrient targets. Be creative and provide a good variety of meals throughout the week.
`,
});

const weeklyDietPlanFlow = ai.defineFlow(
  {
    name: 'weeklyDietPlanFlow',
    inputSchema: WeeklyDietPlanInputSchema,
    outputSchema: WeeklyDietPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
