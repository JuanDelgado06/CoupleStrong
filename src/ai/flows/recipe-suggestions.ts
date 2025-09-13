'use server';

/**
 * @fileOverview Recipe suggestion flow that generates recipe ideas based on macronutrient targets and dietary restrictions.
 *
 * - generateRecipeSuggestions - A function that generates recipe suggestions.
 * - RecipeSuggestionsInput - The input type for the generateRecipeSuggestions function.
 * - RecipeSuggestionsOutput - The return type for the generateRecipeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const RecipeSuggestionsInputSchema = z.object({
  macronutrientTargets: z.object({
    calories: z.number().describe('The target number of calories for the recipe.'),
    protein: z.number().describe('The target amount of protein in grams.'),
    carbohydrates: z.number().describe('The target amount of carbohydrates in grams.'),
    fat: z.number().describe('The target amount of fat in grams.'),
  }).describe('Macronutrient targets for the recipe.'),
  excludedIngredients: z.string().describe('A comma-separated list of ingredients to exclude from the recipe.'),
  substituteIngredients: z.string().describe('A comma-separated list of ingredients to substitute in the recipe, with original ingredient and substitute separated by a colon (e.g., butter:olive oil, sugar:honey).'),
});
export type RecipeSuggestionsInput = z.infer<typeof RecipeSuggestionsInputSchema>;

const RecipeSchema = z.object({
  name: z.string().describe('The name of the recipe.'),
  ingredients: z.string().describe('The full list of ingredients for the recipe.'),
  instructions: z.string().describe('The instructions for preparing the recipe.'),
  'macronutrient breakdown': z.string().describe('The macronutrient breakdown of the recipe')
});

const RecipeSuggestionsOutputSchema = z.object({
  recipeSuggestions: z.array(RecipeSchema).describe('A list of recipe suggestions that meet the specified criteria.')
});
export type RecipeSuggestionsOutput = z.infer<typeof RecipeSuggestionsOutputSchema>;

export async function generateRecipeSuggestions(input: RecipeSuggestionsInput): Promise<RecipeSuggestionsOutput> {
  return recipeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeSuggestionsPrompt',
  input: {schema: RecipeSuggestionsInputSchema},
  output: {schema: RecipeSuggestionsOutputSchema},
  model: googleAI('gemini-1.5-flash-latest'),
  prompt: `You are a recipe generator who provides creative, delicious and healthy recipe suggestions.

  Consider the following macronutrient targets:
  Calories: {{{macronutrientTargets.calories}}}
  Protein: {{{macronutrientTargets.protein}}}g
  Carbohydrates: {{{macronutrientTargets.carbohydrates}}}g
  Fat: {{{macronutrientTargets.fat}}}g

  Please exclude the following ingredients: {{{excludedIngredients}}}

  Please substitute the following ingredients: {{{substituteIngredients}}}

  Generate 3 recipe suggestions that meet these criteria. Each recipe suggestion should include the recipe name, the full list of ingredients, the instructions for preparing the recipe and the macronutrient breakdown.
  `,
});

const recipeSuggestionsFlow = ai.defineFlow(
  {
    name: 'recipeSuggestionsFlow',
    inputSchema: RecipeSuggestionsInputSchema,
    outputSchema: RecipeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    
    // DEBUG: Log the raw output from the AI
    console.log('Respuesta cruda de la IA:', JSON.stringify(output, null, 2));

    if (!output?.recipeSuggestions) {
      return { recipeSuggestions: [] };
    }

    // Safely parse each suggestion to ensure it conforms to the schema.
    const validSuggestions = output.recipeSuggestions.reduce((acc: z.infer<typeof RecipeSchema>[], recipe) => {
      // safeParse will not throw an error on failure.
      const parsed = RecipeSchema.safeParse(recipe);
      if (parsed.success) {
        acc.push(parsed.data);
      }
      return acc;
    }, []);

    return { recipeSuggestions: validSuggestions };
  }
);
