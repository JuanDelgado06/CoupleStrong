'use server';

/**
 * @fileOverview A flow for generating a weekly diet plan based on macronutrient targets.
 *
 * - generateWeeklyDiet - A function that generates a weekly diet plan.
 * - WeeklyDietInput - The input type for the generateWeeklydiet function.
 * - WeeklyDietOutput - The return type for the generateWeeklyDiet function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';
import type {WeeklyDiet} from '@/types';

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
  calories: z.number().describe('Calorías diarias objetivo a obtener de la comida.'),
  protein: z.number().describe('Proteínas diarias objetivo en gramos a obtener de la comida.'),
  carbs: z.number().describe('Carbohidratos diarios objetivo en gramos a obtener de la comida.'),
  fat: z.number().describe('Grasas diarias objetivo en gramos a obtener de la comida.'),
  wheyProtein: z
    .number()
    .optional()
    .describe('Gramos de proteína de suero que el usuario ya consume al día.'),
  wheyCalories: z
    .number()
    .optional()
    .describe('Calorías que el batido de suero ya le aporta al usuario al día.'),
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
  model: googleAI('gemini-1.5-flash-latest'),
  prompt: `Eres un nutricionista experto. Tu tarea es crear un plan de comidas semanal, variado y saludable, basado en los objetivos de macronutrientes del usuario.

Sigue estas reglas estrictamente:
1.  **Estructura del Plan**: Crea un plan para los 7 días de la semana. Las claves del objeto JSON para los días deben ser en minúsculas y con tildes: lunes, martes, miércoles, jueves, viernes, sábado, domingo.
2.  **Formato de Comida**: Para cada día, proporciona sugerencias específicas para el desayuno, el almuerzo y la cena.
3.  **Especifica Cantidades**: Para los componentes clave de cada comida (ej. pollo, arroz, avena), especifica la cantidad sugerida en gramos (ej. 150g de pechuga de pollo, 70g de avena) para CUMPLIR con los macros objetivo.
4.  **No uses Placeholders**: Cada sugerencia de comida debe ser única y detallada. No uses textos como "sobras de la cena anterior".
5.  **Variedad**: Asegúrate de que el plan sea variado a lo largo de la semana.

---

Ahora, crea un nuevo plan de dieta basado en los siguientes objetivos del **usuario actual**.

**Importante:** Los macros objetivo a continuación son los que el usuario debe obtener **SOLO DE LA COMIDA**.

**Objetivos de Macronutrientes (solo de comida):**
- Calorías: {{calories}}
- Proteínas: {{protein}}g
- Carbohidratos: {{carbs}}g
- Grasas: {{fat}}g

{{#if wheyProtein}}
{{#if wheyCalories}}
**Información del Suplemento del Usuario (YA DESCONTADO):**
*   El usuario consume un suplemento que le aporta {{wheyProtein}}g de proteína y {{wheyCalories}} calorías. **NO** necesitas tener esto en cuenta para tus cálculos, ya que los objetivos de arriba ya están ajustados. Solo menciónalo en alguna de las comidas como un complemento (ej. "Batido de proteína post-entreno").
{{/if}}
{{/if}}

Genera el plan de dieta para el usuario actual ahora, siguiendo el formato y la calidad requeridos.`,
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
