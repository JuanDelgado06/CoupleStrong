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
  miercoles: MealPlanSchema.optional(),
  miércoles: MealPlanSchema.optional(),
  jueves: MealPlanSchema,
  viernes: MealPlanSchema,
  sabado: MealPlanSchema.optional(),
  sábado: MealPlanSchema.optional(),
  domingo: MealPlanSchema,
}).transform((data) => {
    if (data.miercoles && !data.miércoles) {
        data.miércoles = data.miercoles;
    }
    delete data.miercoles;
    
    if (data.sabado && !data.sábado) {
        data.sábado = data.sabado;
    }
    delete data.sabado;

    // Cast to a type that allows for optional miércoles/sábado before the final check.
    const transformedData = data as Partial<WeeklyDiet> & { lunes: any, martes: any, jueves: any, viernes: any, domingo: any };

    // To ensure the final output matches the strict WeeklyDiet type,
    // we must provide a fallback if a day is missing.
    if (!transformedData.miércoles) {
        transformedData.miércoles = { breakfast: 'Día de descanso', lunch: 'Día de descanso', dinner: 'Día de descanso' };
    }
    if (!transformedData.sábado) {
        transformedData.sábado = { breakfast: 'Día de descanso', lunch: 'Día de descanso', dinner: 'Día de descanso' };
    }

    return transformedData as WeeklyDiet;
});


const WeeklyDietInputSchema = z.object({
  calories: z.number().describe('Calorías diarias objetivo.'),
  protein: z.number().describe('Proteínas diarias objetivo en gramos.'),
  carbs: z.number().describe('Carbohidratos diarios objetivo en gramos.'),
  fat: z.number().describe('Grasas diarias objetivo en gramos.'),
  wheyProtein: z.number().optional().describe('Gramos de proteína de suero que el usuario consume al día.'),
  wheyCalories: z.number().optional().describe('Calorías que el batido de suero le aporta al usuario al día.'),
}).refine(data => {
    // If wheyProtein is provided, wheyCalories must also be provided.
    return data.wheyProtein === undefined || data.wheyCalories !== undefined;
}, {
    message: "Si se proporciona wheyProtein, también se debe proporcionar wheyCalories.",
    path: ["wheyCalories"],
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
  prompt: `Eres un nutricionista experto. Crea un plan de comidas de 7 días, variado y saludable, basado en los siguientes objetivos de macronutrientes.

Proporciona sugerencias de comidas específicas y accionables para el desayuno, el almuerzo y la cena de cada día de la semana en español.
Para los componentes principales de cada comida (por ejemplo, pollo, arroz, avena), especifica la cantidad sugerida en gramos (p. ej., 150g de pechuga de pollo, 70g de avena).
No utilices marcadores de posición como "sobras". Cada comida debe ser única.

{{#if wheyProtein}}{{#if wheyCalories}}
El usuario consume un suplemento que le aporta {{wheyProtein}}g de proteína y {{wheyCalories}} calorías.
Integra inteligentemente un batido de proteínas en el plan, por ejemplo, como parte del desayuno o como una merienda post-entrenamiento, y ajusta las otras comidas para cumplir con los objetivos generales.
{{/if}}{{/if}}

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
    const {output} = await dietPrompt(input);
    return output!;
  }
);
