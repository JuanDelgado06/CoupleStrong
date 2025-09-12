'use server';

/**
 * @fileOverview A flow for generating a weekly diet plan based on macronutrient targets.
 *
 * - generateWeeklyDiet - A function that generates a weekly diet plan.
 * - WeeklyDietInput - The input type for the generateWeeklydiet function.
 * - WeeklyDietOutput - The return type for the generateWeeklyDiet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { WeeklyDiet } from '@/types';

const MealPlanSchema = z.object({
    breakfast: z.string().describe('La comida de desayuno para el día.'),
    lunch: z.string().describe('La comida de almuerzo para el día.'),
    dinner: z.string().describe('La comida de cena para el día.'),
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
  calories: z.number().describe('Calorías diarias objetivo.'),
  protein: z.number().describe('Proteínas diarias objetivo en gramos.'),
  carbs: z.number().describe('Carbohidratos diarios objetivo en gramos.'),
  fat: z.number().describe('Grasas diarias objetivo en gramos.'),
  wheyProtein: z.number().optional().describe('Gramos de proteína de suero que el usuario consume al día.'),
  wheyCalories: z.number().optional().describe('Calorías que el batido de suero le aporta al usuario al día.'),
});


export type WeeklyDietInput = z.infer<typeof WeeklyDietInputSchema>;
export type WeeklyDietOutput = WeeklyDiet;

export async function generateWeeklyDiet(
  input: WeeklyDietInput
): Promise<WeeklyDietOutput> {
  return generateWeeklyDietFlow(input);
}

const basePrompt = `Eres un nutricionista experto. Crea un plan de comidas de 7 días, variado y saludable, basado en los siguientes objetivos de macronutrientes.

Proporciona sugerencias de comidas específicas y accionables para el desayuno, el almuerzo y la cena de cada día de la semana en español.
Para los componentes principales de cada comida (por ejemplo, pollo, arroz, avena), especifica la cantidad sugerida en gramos (p. ej., 150g de pechuga de pollo, 70g de avena).
No utilices marcadores de posición como "sobras". Cada comida debe ser única.
Debes devolver un plan para todos los 7 días de la semana: lunes, martes, miércoles, jueves, viernes, sábado, domingo. Asegúrate de usar las tildes correctamente.`;

const dietPrompt = ai.definePrompt({
  name: 'generateWeeklyDietPrompt',
  input: {schema: WeeklyDietInputSchema},
  output: {schema: WeeklyDietSchema},
  prompt: `${basePrompt}

Asegúrate de que la ingesta diaria total coincida aproximadamente con los objetivos del usuario.

Objetivos:
- Calorías: {{{calories}}}
- Proteínas: {{{protein}}}g
- Carbohidratos: {{{carbs}}}g
- Grasas: {{{fat}}}g

Genera el plan de dieta ahora.`,
});

const dietWithWheyPrompt = ai.definePrompt({
  name: 'generateWeeklyDietWithWheyPrompt',
  input: {schema: WeeklyDietInputSchema},
  output: {schema: WeeklyDietSchema},
  prompt: `${basePrompt}

El usuario consume un suplemento que le aporta {{wheyProtein}}g de proteína y {{wheyCalories}} calorías.
Integra inteligentemente un batido de proteínas en el plan, por ejemplo, como parte del desayuno o como una merienda post-entrenamiento, y ajusta las otras comidas para cumplir con los objetivos generales.

Asegúrate de que la ingesta diaria total coincida aproximadamente con los objetivos del usuario.

Objetivos:
- Calorías: {{{calories}}}
- Proteínas: {{{protein}}}g
- Carbohidratos: {{{carbs}}}g
- Grasas: {{{fat}}}g

Genera el plan de dieta ahora.`,
});

const generateWeeklyDietFlow = ai.defineFlow(
  {
    name: 'generateWeeklyDietFlow',
    inputSchema: WeeklyDietInputSchema,
    outputSchema: WeeklyDietSchema,
  },
  async input => {
    let response;
    if (input.wheyProtein && input.wheyCalories) {
      response = await dietWithWheyPrompt(input);
    } else {
      response = await dietPrompt(input);
    }
    return response.output!;
  }
);
